'use client';

import { useEffect, useMemo, useState } from 'react';
import { PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { addDaysKey, todayKey } from '@/lib/dates';
import { fetchHotelMateAvailability } from '@/lib/hotelmate';
import { AmenityIcon } from '@/components/ui/AmenityIcon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cx } from '@/lib/utils';
import s from './FacilitiesGrid.module.scss';

export function FacilitiesGrid() {
  const booking = useBooking();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const [apiServices, setApiServices] = useState<string[]>([]);
  const [roomAmenities, setRoomAmenities] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    setApiServices([]);
    setRoomAmenities([]);
    fetchHotelMateAvailability({
      fromDate: todayKey(),
      toDate: addDaysKey(todayKey(), 1),
      noOfRooms: 1,
      noOfPersons: 1,
    }, controller.signal, selectedProperty.hotelmatePropertyId)
      .then((availability) => {
        setApiServices(availability.services);
        setRoomAmenities([...new Set(availability.rooms.flatMap((room) => room.amenities))]);
      })
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === 'AbortError') return;
        setApiServices([]);
        setRoomAmenities([]);
        setError(true);
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [selectedProperty.hotelmatePropertyId]);

  const propertyNotes = useMemo(() => [
    `Check-in: ${selectedProperty.checkIn}`,
    `Check-out: ${selectedProperty.checkOut}`,
    ...selectedProperty.features,
  ], [selectedProperty]);
  const facilityCards = [
    { title: 'Hotel facilities', values: apiServices, icon: 'food' as const },
    { title: 'Room amenities', values: roomAmenities, icon: 'wifi' as const },
  ];

  return (
    <section className={s.section} aria-labelledby="facilities-title">
      <SectionHeading
        id="facilities-title"
        eyebrow={`${selectedProperty.name} · Facilities`}
        title={`Facilities at ${selectedProperty.short === 'Airport' ? 'The Greenstar Inn' : 'The Greenstar Inn Premium'}`}
        lead={`View facilities and room amenities for ${selectedProperty.name}, sourced from its HotelMate property record.`}
      />

      <div className={s.grid}>
        {facilityCards.map((item, i) => (
          <Reveal key={item.title} delay={i * 90}>
            <article className={s.card}>
              <span className={s.icon}><AmenityIcon name={item.icon} size={28} /></span>
              <h3>{item.title}</h3>
              {item.values.length ? (
                <ul className={s.facilityList}>{item.values.map((value) => <li key={value}>{value}</li>)}</ul>
              ) : (
                <p>{loading ? 'Loading this property’s live details…' : error ? 'Live details are temporarily unavailable. Please retry from the rooms page.' : 'No details are currently listed for this property.'}</p>
              )}
            </article>
          </Reveal>
        ))}
        <Reveal delay={180}>
          <article className={s.card}>
            <span className={cx(s.icon, s.iconPolicy)}><AmenityIcon name="safety" size={28} /></span>
            <h3>Stay information</h3>
            <ul className={s.facilityList}>{propertyNotes.map((note) => <li key={note}>{note}</li>)}</ul>
          </article>
        </Reveal>
      </div>

      <Reveal>
        <aside className={s.know}>
          <h3>{selectedProperty.name}</h3>
          <ul>
            <li>{selectedProperty.line1}, {selectedProperty.line2}, Odisha {selectedProperty.pin}</li>
            <li><a href={selectedProperty.phoneHref}>{selectedProperty.phone}</a> · <a href={`mailto:${selectedProperty.email}`}>{selectedProperty.email}</a></li>
            <li>Facility availability can vary by room and date. Confirm specific requests with the hotel before booking.</li>
          </ul>
        </aside>
      </Reveal>
    </section>
  );
}
