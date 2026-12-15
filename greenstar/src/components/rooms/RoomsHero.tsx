'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { img, type AssetKey } from '@/data/assets';
import { bookingEngineLink, PROPERTIES } from '@/data/site';
import { MAX_ADULTS, MAX_CHILDREN, MAX_ROOMS, useBooking } from '@/context/BookingContext';
import { addDaysKey, todayKey } from '@/lib/dates';
import { cssVars, cx } from '@/lib/utils';
import { ArrowRightIcon, CalendarIcon, ChevronDownIcon, PeopleIcon, PinIcon } from '@/components/ui/Icons';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import s from './RoomsHero.module.scss';

interface Scene {
  key: AssetKey;
  label: string;
  area: string;
  pos: string;
}

const AIRPORT_SCENES: Scene[] = [
  { key: 'propAirport', label: 'Airport Road', area: '1 km from Airport', pos: '58%' },
  { key: 'hotel1', label: 'Classic Stay', area: 'Air-conditioned comfort', pos: '50%' },
  { key: 'hotel2', label: 'Saver Comfort', area: 'Quiet city rest', pos: '48%' },
  { key: 'hotel3', label: 'Suite Living', area: 'Extra space to unwind', pos: '50%' },
];

const PREMIUM_SCENES: Scene[] = [
  { key: 'premiumHeroOpening', label: 'Premium stay', area: 'Near SUM Hospital', pos: '50%' },
  { key: 'premiumRoom01', label: 'Guest room', area: 'Comfortable room interiors', pos: '50%' },
  { key: 'premiumRoom02', label: 'Room details', area: 'A second room view', pos: '50%' },
  { key: 'premiumReception', label: 'Reception', area: 'The Greenstar Inn Premium', pos: '50%' },
];

const HEADLINE = 'Rooms made for easy stays';
const SCENE_MS = 6500;

export function RoomsHero() {
  const booking = useBooking();
  const reducedMotion = useReducedMotion();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const isPremium = selectedProperty.slug === PROPERTIES[1].slug;
  const scenes = isPremium ? PREMIUM_SCENES : AIRPORT_SCENES;
  const heroRef = useRef<HTMLElement>(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [guestsDraft, setGuestsDraft] = useState(String(booking.guests));
  const [roomsDraft, setRoomsDraft] = useState(String(booking.roomCount));

  useEffect(() => { setGuestsDraft(String(booking.guests)); }, [booking.guests]);
  useEffect(() => { setRoomsDraft(String(booking.roomCount)); }, [booking.roomCount]);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % scenes.length);
    }, SCENE_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, scenes]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || reducedMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    let nx = 0;
    let ny = 0;
    const paint = () => {
      raf = 0;
      el.style.setProperty('--px', `${nx.toFixed(2)}px`);
      el.style.setProperty('--py', `${ny.toFixed(2)}px`);
    };
    const onMove = (event: PointerEvent) => {
      const r = el.getBoundingClientRect();
      nx = ((event.clientX - r.left) / Math.max(1, r.width) - 0.5) * -22;
      ny = ((event.clientY - r.top) / Math.max(1, r.height) - 0.5) * -14;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    el.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      el.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  const fromDate = booking.checkIn ?? todayKey();
  const toDate = booking.checkOut ?? addDaysKey(fromDate, 1);
  const bookUrl = bookingEngineLink({
    fromDate,
    toDate,
    noOfRooms: booking.roomCount,
    noOfPersons: booking.guests,
    noOfAdults: booking.adults,
    noOfChildren: booking.children,
  }, selectedProperty.slug);

  const scrollToRooms = () => {
    const target = document.getElementById('rooms');
    if (target) target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const words = HEADLINE.split(' ');
  const activeScene = scenes[sceneIndex] ?? scenes[0];

  return (
    <header ref={heroRef} className={s.hero} style={cssVars({ '--px': '0px', '--py': '0px' })}>
      {/* Multi-scene Ken Burns background stage */}
      <div className={s.stage} aria-hidden="true">
        {scenes.map((scene, i) => (
          <div
            key={scene.key}
            className={cx(s.slide, i === sceneIndex && s.slideActive)}
            style={{
              backgroundImage: `url("${img(scene.key, 2400)}")`,
              backgroundPosition: `center ${scene.pos}`,
            }}
          />
        ))}
        <div className={s.orbA} />
        <div className={s.orbB} />
        <div className={s.vignette} />
        <div className={s.fade} />
      </div>

      {/* Main content */}
      <div className={s.shell}>
        <div className={s.topRow}>
          <div className={s.copy}>
            <p className={s.eyebrow}>
              <span className={s.pulse} aria-hidden="true" />
              {selectedProperty.name} · Live rooms, rates and facilities
            </p>

            <h1 className={s.title} aria-label={HEADLINE}>
              {words.map((word, i) => (
                <Fragment key={`${word}-${i}`}>
                  <span className={s.word} aria-hidden="true">
                    <span className={s.wordInner} style={{ animationDelay: `${160 + i * 85}ms` }}>
                      {word}
                    </span>
                  </span>{' '}
                </Fragment>
              ))}
            </h1>

            <p className={s.lead}>
              Live room categories, facilities, nightly rates, and rate plans for {selectedProperty.name}.
            </p>

            <div className={s.badges}>
              <span><PinIcon size={13} /> {selectedProperty.area}</span>
              <span>Check-in {selectedProperty.checkIn}</span>
              <span>Check-out {selectedProperty.checkOut}</span>
              <span>{selectedProperty.features.join(' · ')}</span>
            </div>
          </div>

          {/* Interactive scene selector */}
          <aside className={s.sceneRail} aria-label="Property gallery scenes">
            <div className={s.sceneMeta}>
              <small>SCENE {String(sceneIndex + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}</small>
              <strong>{activeScene.label}</strong>
              <span>{activeScene.area}</span>
            </div>
            <div className={s.sceneList}>
              {scenes.map((scene, i) => (
                <button
                  key={scene.key}
                  type="button"
                  className={cx(s.sceneBtn, i === sceneIndex && s.sceneBtnOn)}
                  onClick={() => setSceneIndex(i)}
                  aria-label={`Preview ${scene.label}`}
                  aria-pressed={i === sceneIndex}
                >
                  <span
                    className={s.sceneThumb}
                    style={{ backgroundImage: `url("${img(scene.key, 320)}")` }}
                  />
                  {i === sceneIndex && (
                    <span
                      key={`prog-${sceneIndex}`}
                      className={s.sceneProgress}
                      style={{ animationDuration: `${SCENE_MS}ms` }}
                    />
                  )}
                </button>
              ))}
            </div>
          </aside>
        </div>

        {/* Glassmorphic Search & Quick-Jump Dock */}
        <div className={s.dock} role="search" aria-label="Filter rooms by dates and guests">
          <label className={s.dockField}>
            <CalendarIcon size={16} />
            <span>
              <small>Check in</small>
              <input
                type="date"
                min={todayKey()}
                value={fromDate}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value) booking.setDates(value, toDate > value ? toDate : addDaysKey(value, 1));
                }}
              />
            </span>
          </label>

          <label className={s.dockField}>
            <CalendarIcon size={16} />
            <span>
              <small>Check out</small>
              <input
                type="date"
                min={addDaysKey(fromDate, 1)}
                value={toDate}
                onChange={(event) => {
                  if (event.target.value) booking.setDates(fromDate, event.target.value);
                }}
              />
            </span>
          </label>

          <label className={cx(s.dockField, s.dockCompact)}>
            <PeopleIcon size={16} />
            <span>
              <small>Guests</small>
              <input
                type="number"
                min={1}
                max={MAX_ADULTS + MAX_CHILDREN}
                value={guestsDraft}
                onChange={(event) => {
                  const raw = event.target.value;
                  setGuestsDraft(raw);
                  if (!raw) return;
                  const count = Number(raw);
                  if (!Number.isInteger(count) || count < 1 || count > MAX_ADULTS + MAX_CHILDREN) return;
                  booking.setAdults(Math.min(count, MAX_ADULTS));
                  booking.setChildren(Math.min(MAX_CHILDREN, Math.max(0, count - MAX_ADULTS)));
                }}
                onBlur={() => setGuestsDraft(String(booking.guests))}
              />
            </span>
          </label>

          <label className={cx(s.dockField, s.dockCompact)}>
            <span>
              <small>Rooms</small>
              <input
                type="number"
                min={1}
                max={MAX_ROOMS}
                value={roomsDraft}
                onChange={(event) => {
                  const raw = event.target.value;
                  setRoomsDraft(raw);
                  if (!raw) return;
                  const count = Number(raw);
                  if (Number.isInteger(count) && count >= 1 && count <= MAX_ROOMS) booking.setRoomCount(count);
                }}
                onBlur={() => setRoomsDraft(String(booking.roomCount))}
              />
            </span>
          </label>

          <div className={s.dockActions}>
            <button type="button" className={s.exploreBtn} onClick={scrollToRooms}>
              <span>See live rates</span>
              <ChevronDownIcon size={16} />
            </button>
            <a className={s.bookBtn} href={bookUrl} target="_blank" rel="noopener noreferrer">
              <span>Book direct</span>
              <ArrowRightIcon size={15} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
