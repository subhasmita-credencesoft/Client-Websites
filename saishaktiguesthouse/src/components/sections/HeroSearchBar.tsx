"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setField } from "@/store/slices/contactSlice";
import styles from "./HeroSearchBar.module.css";

type PopoverType = "none" | "calendar" | "visitors";
type ActiveTile = "location" | "checkIn" | "checkOut" | "visitors";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatShortDate(iso: string): string {
  if (!iso) return "Add date";
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  const mIdx = Number(parts[1]) - 1;
  const dNum = Number(parts[2]);
  if (mIdx < 0 || mIdx > 11 || Number.isNaN(dNum)) return iso;
  return `${SHORT_MONTHS[mIdx]} ${dNum}`;
}

export default function HeroSearchBar() {
  const dispatch = useAppDispatch();
  const { checkIn, checkOut, adults, children } = useAppSelector(
    (state) => state.contact
  );

  const rootRef = useRef<HTMLDivElement | null>(null);
  const [popover, setPopover] = useState<PopoverType>("none");
  const [activeTile, setActiveTile] = useState<ActiveTile>("checkIn");
  const [pickingEnd, setPickingEnd] = useState(false);

  const initialMonth = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  }, []);
  const [viewMonth, setViewMonth] = useState<Date>(initialMonth);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setPopover("none");
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const todayIso = useMemo(() => toIsoDate(new Date()), []);

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<{ iso: string; day: number } | null> = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({
        iso: toIsoDate(new Date(year, month, d)),
        day: d,
      });
    }
    return cells;
  }, [viewMonth]);

  const handleDaySelect = (iso: string) => {
    if (iso < todayIso) return;

    if (!pickingEnd || !checkIn || iso < checkIn) {
      dispatch(setField({ field: "checkIn", value: iso }));
      if (checkOut && checkOut < iso) {
        dispatch(setField({ field: "checkOut", value: "" }));
      }
      setPickingEnd(true);
      setActiveTile("checkOut");
    } else {
      dispatch(setField({ field: "checkOut", value: iso }));
      setPickingEnd(false);
      setActiveTile("visitors");
      setPopover("visitors");
    }
  };

  const totalGuests = adults + children;
  const guestsLabel =
    totalGuests > 0
      ? `${totalGuests} ${totalGuests === 1 ? "guest" : "guests"}`
      : "Add guests";

  const handleSearchClick = () => {
    setPopover("none");
    const staysEl = document.getElementById("stays");
    if (staysEl) {
      staysEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div ref={rootRef} className={styles.wrap}>
      <div className={styles.bar}>
        <button
          type="button"
          className={`${styles.field} ${styles.locationField} ${
            activeTile === "location" ? styles.fieldActive : ""
          }`.trim()}
          onClick={() => {
            setActiveTile("location");
            setPopover("none");
          }}
        >
          <span className={styles.fieldHead}>
            <Icon icon="lucide:map-pin" width={15} />
            <span className={styles.fieldTitle}>Saheed Nagar</span>
          </span>
          <span className={styles.fieldSub}>B-48, Bhubaneswar</span>
        </button>

        <span className={styles.sep} aria-hidden="true" />

        <button
          type="button"
          className={`${styles.field} ${
            activeTile === "checkIn" ? styles.fieldActive : ""
          }`.trim()}
          onClick={() => {
            setActiveTile("checkIn");
            setPickingEnd(false);
            setPopover((p) => (p === "calendar" && !pickingEnd ? "none" : "calendar"));
          }}
        >
          <span className={styles.fieldHead}>
            <Icon icon="lucide:calendar" width={15} />
            <span className={styles.fieldTitle}>Check in</span>
          </span>
          <span className={styles.fieldSub}>{formatShortDate(checkIn)}</span>
        </button>

        <span className={styles.sep} aria-hidden="true" />

        <button
          type="button"
          className={`${styles.field} ${
            activeTile === "checkOut" ? styles.fieldActive : ""
          }`.trim()}
          onClick={() => {
            setActiveTile("checkOut");
            setPickingEnd(true);
            setPopover((p) => (p === "calendar" && pickingEnd ? "none" : "calendar"));
          }}
        >
          <span className={styles.fieldHead}>
            <Icon icon="lucide:calendar" width={15} />
            <span className={styles.fieldTitle}>Check out</span>
          </span>
          <span className={styles.fieldSub}>{formatShortDate(checkOut)}</span>
        </button>

        <span className={styles.sep} aria-hidden="true" />

        <button
          type="button"
          className={`${styles.field} ${
            activeTile === "visitors" ? styles.fieldActive : ""
          }`.trim()}
          onClick={() => {
            setActiveTile("visitors");
            setPopover((p) => (p === "visitors" ? "none" : "visitors"));
          }}
        >
          <span className={styles.fieldHead}>
            <Icon icon="lucide:users" width={15} />
            <span className={styles.fieldTitle}>Visitors</span>
          </span>
          <span className={styles.fieldSub}>{guestsLabel}</span>
        </button>

        <button
          type="button"
          className={styles.sendBtn}
          onClick={handleSearchClick}
          aria-label="Explore recommended stays"
        >
          <Icon icon="lucide:send" width={16} />
        </button>
      </div>

      {popover === "calendar" && (
        <div
          className={`${styles.popover} ${styles.calendarPopover}`}
          role="dialog"
          aria-label="Select check-in and check-out dates"
        >
          <div className={styles.calHeader}>
            <button
              type="button"
              className={styles.calArrow}
              aria-label="Previous month"
              onClick={() =>
                setViewMonth(
                  new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1)
                )
              }
            >
              <Icon icon="lucide:chevron-left" width={16} />
            </button>
            <strong className={styles.calMonth}>
              {MONTHS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
            </strong>
            <button
              type="button"
              className={styles.calArrow}
              aria-label="Next month"
              onClick={() =>
                setViewMonth(
                  new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1)
                )
              }
            >
              <Icon icon="lucide:chevron-right" width={16} />
            </button>
          </div>

          <div className={styles.calGrid}>
            {WEEKDAYS.map((wd) => (
              <span key={wd} className={styles.calWeekday}>
                {wd}
              </span>
            ))}

            {calendarCells.map((cell, idx) => {
              if (!cell) {
                return <span key={`empty-${idx}`} className={styles.calBlank} />;
              }
              const disabled =
                cell.iso < todayIso ||
                (pickingEnd && Boolean(checkIn) && cell.iso < checkIn);
              const isStart = cell.iso === checkIn;
              const isEnd = cell.iso === checkOut;
              const inRange =
                Boolean(checkIn) &&
                Boolean(checkOut) &&
                cell.iso > checkIn &&
                cell.iso < checkOut;

              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleDaySelect(cell.iso)}
                  className={`${styles.calDay} ${
                    isStart || isEnd ? styles.calDaySelected : ""
                  } ${inRange ? styles.calDayRange : ""}`.trim()}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {popover === "visitors" && (
        <div
          className={`${styles.popover} ${styles.visitorsPopover}`}
          role="dialog"
          aria-label="Select guests"
        >
          <div className={styles.guestRow}>
            <div>
              <strong className={styles.guestType}>Adults</strong>
              <span className={styles.guestHint}>Ages 13 or above</span>
            </div>
            <div className={styles.stepper}>
              <button
                type="button"
                className={styles.stepBtn}
                aria-label="Decrease adults"
                disabled={adults <= 1}
                onClick={() =>
                  dispatch(
                    setField({ field: "adults", value: Math.max(1, adults - 1) })
                  )
                }
              >
                <Icon icon="lucide:minus" width={14} />
              </button>
              <span className={styles.stepCount}>{adults}</span>
              <button
                type="button"
                className={styles.stepBtn}
                aria-label="Increase adults"
                disabled={adults >= 4}
                onClick={() =>
                  dispatch(
                    setField({ field: "adults", value: Math.min(4, adults + 1) })
                  )
                }
              >
                <Icon icon="lucide:plus" width={14} />
              </button>
            </div>
          </div>

          <div className={styles.guestRow}>
            <div>
              <strong className={styles.guestType}>Children</strong>
              <span className={styles.guestHint}>Ages 2–12</span>
            </div>
            <div className={styles.stepper}>
              <button
                type="button"
                className={styles.stepBtn}
                aria-label="Decrease children"
                disabled={children <= 0}
                onClick={() =>
                  dispatch(
                    setField({
                      field: "children",
                      value: Math.max(0, children - 1),
                    })
                  )
                }
              >
                <Icon icon="lucide:minus" width={14} />
              </button>
              <span className={styles.stepCount}>{children}</span>
              <button
                type="button"
                className={styles.stepBtn}
                aria-label="Increase children"
                disabled={children >= 3}
                onClick={() =>
                  dispatch(
                    setField({
                      field: "children",
                      value: Math.min(3, children + 1),
                    })
                  )
                }
              >
                <Icon icon="lucide:plus" width={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
