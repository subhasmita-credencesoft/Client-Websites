'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Heart,
  Star,
  Users,
  Waves,
  Wind,
  Wifi,
  Tv,
  Coffee,
  ShowerHead,
  ShieldCheck,
  Car,
  Trees,
  CheckCircle2,
  Calendar,
  MessageCircle,
  Phone,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Clock,
} from 'lucide-react';
import { Room, getRoomBySlugOrId } from '@/data/roomsData';
import { RESORT_DATA } from '@/data/resortData';
import { useHotelRooms } from '@/hooks/useHotelRooms';
import {
  getTodayDateString,
  getTomorrowDateString,
  formatDateToYYYYMMDD,
  generateBookingEngineUrl,
  getGstPercentageForAmount,
} from '@/services/hotelApi';
import type { ApiRatePlan } from '@/types/hotelApi';
import RoomCard from '@/components/home/RoomCard';
import styles from './RoomDetailClient.module.scss';

const amenityIcons: Record<string, React.ReactNode> = {
  Wifi: <Wifi size={20} />,
  Tv: <Tv size={20} />,
  Waves: <Waves size={20} />,
  Wind: <Wind size={20} />,
  Coffee: <Coffee size={20} />,
  ShowerHead: <ShowerHead size={20} />,
  ShieldCheck: <ShieldCheck size={20} />,
  Car: <Car size={20} />,
  Trees: <Trees size={20} />,
  Heart: <Heart size={20} />,
  Users: <Users size={20} />,
  Clock: <Clock size={20} />,
  Sparkles: <Sparkles size={20} />,
};

interface Props {
  slug?: string;
  room?: Room;
  initialRoom?: Room;
  similarRooms?: Room[];
  initialSimilarRooms?: Room[];
}

export default function RoomDetailClient({
  slug = '',
  room: propRoom,
  initialRoom,
  similarRooms: propSimilarRooms,
  initialSimilarRooms = [],
}: Props) {
  const { rooms, loading, updateDates, updateGuests } = useHotelRooms({
    initialRooms: initialRoom ? [initialRoom, ...initialSimilarRooms] : undefined,
  });

  // Prefer live API room once fetched so availability, rate plans, and prices reflect selected dates
  const room =
    (slug ? getRoomBySlugOrId(slug, rooms) : undefined) ||
    propRoom ||
    initialRoom;

  const similarRooms =
    propSimilarRooms && propSimilarRooms.length > 0
      ? propSimilarRooms
      : initialSimilarRooms && initialSimilarRooms.length > 0
      ? initialSimilarRooms
      : rooms.filter((r) => r.id !== room?.id).slice(0, 3);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [minDate, setMinDate] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [selectedPlanCode, setSelectedPlanCode] = useState<string>('BASE');

  useEffect(() => {
    const today = getTodayDateString();
    setMinDate(today);
    setCheckIn(today);
    setCheckOut(getTomorrowDateString());
  }, []);

  const ratePlans: ApiRatePlan[] = useMemo(() => {
    return Array.isArray(room?.ratePlans) ? room.ratePlans : [];
  }, [room?.ratePlans]);

  const selectedPlan = useMemo(() => {
    if (selectedPlanCode === 'BASE') return null;
    return ratePlans.find((p) => p.code === selectedPlanCode) || null;
  }, [ratePlans, selectedPlanCode]);

  // Nights calculation with NaN and empty-date protection
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 1;
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const t1 = d1.getTime();
    const t2 = d2.getTime();
    if (!Number.isFinite(t1) || !Number.isFinite(t2)) return 1;
    const diff = Math.ceil((t2 - t1) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const baseRoomPrice =
    room && Number.isFinite(room.price) && room.price > 0 ? room.price : 0;
  const activeNightlyPrice =
    selectedPlan && Number.isFinite(selectedPlan.amount) && selectedPlan.amount > 0
      ? selectedPlan.amount
      : baseRoomPrice;

  const baseIncludedGuests = Math.max(1, room?.minGuests || 2);
  const extraGuestCount = Math.max(0, guests - baseIncludedGuests);
  const extraChargePerPerson =
    selectedPlan &&
    typeof selectedPlan.extraChargePerPerson === 'number' &&
    Number.isFinite(selectedPlan.extraChargePerPerson)
      ? selectedPlan.extraChargePerPerson
      : typeof room?.extraChargePerPerson === 'number' &&
        Number.isFinite(room.extraChargePerPerson)
      ? room.extraChargePerPerson
      : 0;
  const extraGuestTotal = extraGuestCount * extraChargePerPerson * nights;

  const roomSubtotal = activeNightlyPrice * nights;
  const totalBeforeTax = roomSubtotal + extraGuestTotal;
  const perNightEffective = nights > 0 ? totalBeforeTax / nights : totalBeforeTax;
  const gstPercent = getGstPercentageForAmount(perNightEffective, room?.taxSlabs);
  const gstAmount = Math.round(totalBeforeTax * (gstPercent / 100));
  const grandTotal = totalBeforeTax + gstAmount;

  const handleCheckInChange = (val: string) => {
    setCheckIn(val);
    let nextOut = checkOut;
    if (val && checkOut && val >= checkOut) {
      const next = new Date(`${val}T00:00:00`);
      if (Number.isFinite(next.getTime())) {
        next.setDate(next.getDate() + 1);
        nextOut = formatDateToYYYYMMDD(next);
        setCheckOut(nextOut);
      }
    }
    if (val && nextOut && nextOut > val) {
      updateDates(val, nextOut);
    }
  };

  const handleCheckOutChange = (val: string) => {
    setCheckOut(val);
    if (checkIn && val && val > checkIn) {
      updateDates(checkIn, val);
    }
  };

  const handleGuestsChange = (val: number) => {
    const safeGuests = Number.isFinite(val) && val > 0 ? val : 1;
    setGuests(safeGuests);
    updateGuests(safeGuests, 1);
  };

  const bookingUrl =
    checkIn && checkOut && room
      ? generateBookingEngineUrl({
          checkIn,
          checkOut,
          adults: guests,
          children: 0,
          rooms: 1,
          roomId: room.id,
          ratePlanCode: selectedPlan?.code,
        })
      : generateBookingEngineUrl(
          room ? { roomId: room.id, ratePlanCode: selectedPlan?.code } : undefined
        );

  const whatsappMessage = room
    ? encodeURIComponent(
        `Hello Tarangan Resort! I would like to book the *${room.title}*${
          selectedPlan ? ` (${selectedPlan.name})` : ''
        } from ${checkIn} to ${checkOut} (${nights} night${
          nights > 1 ? 's' : ''
        }) for ${guests} guests. Estimated Total: ₹${grandTotal.toLocaleString(
          'en-IN'
        )}. Please confirm availability!`
      )
    : '';

  if (!room) {
    if (loading) {
      return (
        <div className={styles.page}>
          <div className={styles.topBand}>
            <div className={styles.container}>
              <nav className={styles.breadcrumb}>
                <Link href="/">Home</Link>
                <ChevronRight size={13} />
                <Link href="/rooms">Accommodations</Link>
                <ChevronRight size={13} />
                <span>Loading Room...</span>
              </nav>
            </div>
          </div>
          <div className={styles.container} style={{ padding: '80px 20px', textAlign: 'center' }}>
            <p style={{ fontSize: '1.2rem', color: '#666' }}>Fetching live cottage details...</p>
          </div>
        </div>
      );
    }

    return (
      <div className={styles.page}>
        <div className={styles.topBand}>
          <div className={styles.container}>
            <nav className={styles.breadcrumb}>
              <Link href="/">Home</Link>
              <ChevronRight size={13} />
              <Link href="/rooms">Accommodations</Link>
            </nav>
          </div>
        </div>
        <div className={styles.container} style={{ padding: '80px 20px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '16px', color: '#1B2D2A' }}>Room Not Found</h2>
          <p style={{ color: '#666', marginBottom: '24px' }}>
            We could not find the requested accommodation in our live inventory.
          </p>
          <Link
            href="/rooms"
            style={{
              display: 'inline-block',
              padding: '12px 28px',
              backgroundColor: '#C59A78',
              color: '#fff',
              borderRadius: '8px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Browse All Accommodations
          </Link>
        </div>
      </div>
    );
  }

  const safeImages =
    Array.isArray(room.images) && room.images.length > 0
      ? room.images
      : ['/images/hero/hero-drone-sunset.jpg'];
  const safeFeatures = Array.isArray(room.features) ? room.features : [];
  const safeAmenities = Array.isArray(room.amenities) ? room.amenities : [];
  const safeServices = Array.isArray(room.propertyServices) ? room.propertyServices : [];
  const availableCount =
    typeof room.noOfAvailable === 'number' && Number.isFinite(room.noOfAvailable)
      ? room.noOfAvailable
      : room.inventoryCount;
  const totalCount = room.inventoryCount || availableCount || 1;
  const availStatus = room.availabilityStatus || 'Open';
  const safeIndex = activeImageIndex < safeImages.length ? activeImageIndex : 0;
  const currentImage = safeImages[safeIndex] || '/images/hero/hero-drone-sunset.jpg';

  return (
    <div className={styles.page}>
      {/* Top Peach Tone Band */}
      <div className={styles.topBand}>
        <div className={styles.container}>
          {/* Breadcrumb Navigation */}
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <Link href="/rooms">Accommodations</Link>
            <ChevronRight size={13} />
            <span className={styles.currentCrumb}>{room.title}</span>
          </nav>
          <h1
            style={{
              fontFamily: 'var(--font-cinzel), var(--font-serif)',
              fontSize: 'clamp(22px, 3vw, 34px)',
              fontWeight: 700,
              color: '#122620',
              marginTop: '10px',
              marginBottom: 0,
              lineHeight: 1.2,
            }}
          >
            {room.title}
          </h1>
        </div>
      </div>

      <div className={styles.container}>
        {/* Main Two-Column Layout */}
        <div className={styles.detailGrid}>
          {/* Left Column: Photos & Room Narrative */}
          <div className={styles.leftCol}>
            {/* Main Active Image Box with Prev/Next Controls */}
            <div className={styles.mainImageBox}>
              <img
                src={currentImage}
                alt={room.title}
                className={styles.mainImage}
                onError={(e) => {
                  if (!e.currentTarget.dataset.fallbackApplied) {
                    e.currentTarget.dataset.fallbackApplied = '1';
                    e.currentTarget.src = '/images/facilities/pool-day.jpg';
                  }
                }}
              />

              {safeImages.length > 1 && (
                <>
                  <button
                    type="button"
                    className={`${styles.navArrow} ${styles.prevArrow}`}
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev > 0 ? prev - 1 : safeImages.length - 1
                      )
                    }
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    className={`${styles.navArrow} ${styles.nextArrow}`}
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev < safeImages.length - 1 ? prev + 1 : 0
                      )
                    }
                    aria-label="Next photo"
                  >
                    <ChevronRight size={22} />
                  </button>
                  <div className={styles.photoCounter}>
                    {safeIndex + 1} / {safeImages.length} Photos
                  </div>
                </>
              )}

              <button
                type="button"
                className={`${styles.heartBtn} ${isLiked ? styles.activeHeart : ''}`}
                onClick={() => setIsLiked(!isLiked)}
                aria-label={isLiked ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart
                  size={18}
                  fill={isLiked ? '#FF4D5E' : 'none'}
                  color={isLiked ? '#FF4D5E' : '#FFFFFF'}
                />
              </button>
              <div className={styles.imageBadge}>{room.category}</div>
            </div>

            {/* Thumbnail Row */}
            {safeImages.length > 1 && (
              <div className={styles.thumbRow}>
                {safeImages.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`${styles.thumbBtn} ${
                      idx === safeIndex ? styles.activeThumb : ''
                    }`}
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`Show photo ${idx + 1}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${room.title} view ${idx + 1}`}
                      loading="lazy"
                      onError={(e) => {
                        if (!e.currentTarget.dataset.fallbackApplied) {
                          e.currentTarget.dataset.fallbackApplied = '1';
                          e.currentTarget.src = '/images/facilities/pool-day.jpg';
                        }
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Host & Management Badge */}
            <div className={styles.hostCard}>
              <div className={styles.hostAvatar}>🌴</div>
              <div>
                <span className={styles.hostedBy}>Hosted with Care by</span>
                <h4 className={styles.hostName}>Tarangan Resort Hospitality Team</h4>
                <p className={styles.hostNote}>
                  On-site management available 24/7 for room service, travel guidance, and Konkani dining requests.
                </p>
              </div>
            </div>

            {/* Full Room Description */}
            <div className={styles.contentSection}>
              <h2 className={styles.sectionTitle}>About this {room.businessProductName || 'Cottage'}</h2>
              {typeof room.fullDescription === 'string' &&
              /<[a-z][\s\S]*>/i.test(room.fullDescription) ? (
                <div
                  className={styles.fullDesc}
                  dangerouslySetInnerHTML={{ __html: room.fullDescription }}
                />
              ) : (
                <p className={styles.fullDesc}>
                  {room.fullDescription || room.shortDescription}
                </p>
              )}
            </div>

            {/* All Live Rate Plans from Hotel API */}
            {ratePlans.length > 0 && (
              <div className={styles.contentSection}>
                <h3 className={styles.subTitle}>
                  Available Rate Plans &amp; Packages ({ratePlans.length})
                </h3>
                <div className={styles.ratePlansList}>
                  {ratePlans.map((plan) => {
                    const isSelected = selectedPlanCode === plan.code;
                    return (
                      <div
                        key={plan.code}
                        role="button"
                        tabIndex={0}
                        className={`${styles.ratePlanCard} ${
                          isSelected ? styles.ratePlanSelected : ''
                        }`}
                        onClick={() =>
                          setSelectedPlanCode(isSelected ? 'BASE' : plan.code)
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedPlanCode(isSelected ? 'BASE' : plan.code);
                          }
                        }}
                      >
                        <div className={styles.ratePlanInfo}>
                          <div className={styles.ratePlanHeader}>
                            <h4 className={styles.ratePlanName}>{plan.name}</h4>
                            <span className={styles.ratePlanCode}>{plan.code}</span>
                            <span className={styles.ratePlanStatus}>
                              {plan.status || 'Open'}
                            </span>
                          </div>
                          <div className={styles.ratePlanMeta}>
                            <span>
                              Occupancy: {plan.minimumOccupancy ?? 1}–{plan.maximumOccupancy ?? room.maxGuests} Guests
                            </span>
                            {typeof plan.extraChargePerPerson === 'number' &&
                              plan.extraChargePerPerson > 0 && (
                                <span>
                                  Extra Guest: +₹{plan.extraChargePerPerson.toLocaleString('en-IN')}/night
                                </span>
                              )}
                            {plan.effectiveDate && plan.expiryDate && (
                              <span>
                                Valid: {plan.effectiveDate} to {plan.expiryDate}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className={styles.ratePlanPriceCol}>
                          <div className={styles.ratePlanAmount}>
                            ₹{Number(plan.amount || baseRoomPrice).toLocaleString('en-IN')}
                            <span> / night</span>
                          </div>
                          <span
                            className={`${styles.selectPlanBtn} ${
                              isSelected ? styles.selectPlanBtnActive : ''
                            }`}
                          >
                            {isSelected ? 'Selected ✓' : 'Select Plan'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Key Features Bullet List */}
            <div className={styles.contentSection}>
              <h3 className={styles.subTitle}>Highlights of this Space</h3>
              <div className={styles.featuresList}>
                {safeFeatures.map((feat, i) => (
                  <div key={i} className={styles.featureItem}>
                    <CheckCircle2 size={18} color="#C59A78" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities Grid */}
            <div className={styles.contentSection}>
              <h3 className={styles.subTitle}>Included Room Facilities</h3>
              <div className={styles.amenitiesGrid}>
                {safeAmenities.map((am, i) => (
                  <div key={i} className={styles.amenityCard}>
                    <div className={styles.amenityIcon}>
                      {am.imageUrl ? (
                        <img
                          src={am.imageUrl}
                          alt={am.label}
                          style={{ width: '22px', height: '22px', objectFit: 'contain' }}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        amenityIcons[am.icon] || <Sparkles size={20} />
                      )}
                    </div>
                    <span className={styles.amenityLabel}>{am.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Property Services & Resort Inclusions from API */}
            {safeServices.length > 0 && (
              <div className={styles.contentSection}>
                <h3 className={styles.subTitle}>Resort Facilities &amp; Nearby Services</h3>
                <div className={styles.servicesTagGrid}>
                  {safeServices.map((srv, idx) => (
                    <span key={`${srv.name}-${idx}`} className={styles.serviceTag}>
                      <CheckCircle2 size={13} color="#10B981" />
                      <span>{srv.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Check-In / Check-Out Policies */}
            <div className={styles.contentSection}>
              <h3 className={styles.subTitle}>Stay Policies &amp; Details</h3>
              <div className={styles.policyBox}>
                <div className={styles.policyRow}>
                  <strong>Check-in:</strong>
                  <span>{RESORT_DATA.policies.checkInTime}</span>
                </div>
                <div className={styles.policyRow}>
                  <strong>Check-out:</strong>
                  <span>{RESORT_DATA.policies.checkOutTime}</span>
                </div>
                <div className={styles.policyRow}>
                  <strong>Booking Restriction:</strong>
                  <span>{room.restriction || 'None'}</span>
                </div>
                <div className={styles.policyRow}>
                  <strong>Extra Person Fee:</strong>
                  <span>
                    {extraChargePerPerson > 0
                      ? `₹${extraChargePerPerson.toLocaleString('en-IN')} / night (beyond ${baseIncludedGuests} guests)`
                      : 'Included up to max occupancy'}
                  </span>
                </div>
                <div className={styles.policyRow}>
                  <strong>Pets:</strong>
                  <span>{RESORT_DATA.policies.petPolicy}</span>
                </div>
                <div className={styles.policyRow}>
                  <strong>Cancellation:</strong>
                  <span>{RESORT_DATA.policies.cancellation}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Booking Card */}
          <div className={styles.rightCol}>
            <div className={styles.bookingCard}>
              {/* Header Price */}
              <div className={styles.priceRow}>
                <div>
                  <span className={styles.priceNumber}>
                    ₹{activeNightlyPrice.toLocaleString('en-IN')}
                  </span>
                  <span className={styles.perNight}> / night</span>
                </div>
                <div className={styles.ratingBrief}>
                  <Star size={14} fill="#F7C325" color="#F7C325" />
                  <strong>{room.rating}</strong>
                  <span>({room.reviewsCount})</span>
                </div>
              </div>

              <div className={styles.availPillRow}>
                <span>
                  {loading
                    ? 'Checking live inventory...'
                    : `${availableCount} of ${totalCount} rooms available (${availStatus})`}
                </span>
                {room.availabilityDate && <span>{room.availabilityDate}</span>}
              </div>

              {/* Date Inputs */}
              <div className={styles.dateSelectorBox}>
                <div className={styles.dateField}>
                  <label>
                    <Calendar size={13} /> Check-In
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    min={minDate || undefined}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                  />
                </div>
                <div className={styles.dateField}>
                  <label>
                    <Calendar size={13} /> Check-Out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn || minDate || undefined}
                    onChange={(e) => handleCheckOutChange(e.target.value)}
                  />
                </div>
              </div>

              {/* Rate Plan Selector */}
              {ratePlans.length > 0 && (
                <div className={styles.guestSelector}>
                  <label>
                    <Sparkles size={14} /> Rate Plan
                  </label>
                  <select
                    value={selectedPlanCode}
                    onChange={(e) => setSelectedPlanCode(e.target.value)}
                    aria-label="Select rate plan"
                  >
                    <option value="BASE">
                      Base Room Tariff — ₹{baseRoomPrice.toLocaleString('en-IN')}/night
                    </option>
                    {ratePlans.map((plan) => (
                      <option key={plan.code} value={plan.code}>
                        {plan.name} ({plan.code}) — ₹
                        {Number(plan.amount || baseRoomPrice).toLocaleString('en-IN')}/night
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className={styles.guestSelector}>
                <label>
                  <Users size={14} /> Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => handleGuestsChange(parseInt(e.target.value, 10))}
                >
                  {Array.from(
                    { length: Math.max(4, room.maxGuests || 4) },
                    (_, idx) => idx + 1
                  ).map((n) => (
                    <option key={n} value={n}>
                      {n} Guest{n > 1 ? 's' : ''}{' '}
                      {n > baseIncludedGuests && extraChargePerPerson > 0
                        ? `(+₹${extraChargePerPerson}/night)`
                        : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Calculation Breakdown */}
              <div className={styles.calcBox}>
                <div className={styles.calcRow}>
                  <span>
                    ₹{activeNightlyPrice.toLocaleString('en-IN')} × {nights} night
                    {nights > 1 ? 's' : ''}
                  </span>
                  <span>₹{roomSubtotal.toLocaleString('en-IN')}</span>
                </div>
                {extraGuestTotal > 0 && (
                  <div className={styles.calcRow}>
                    <span>
                      Extra Guest ({extraGuestCount} × ₹{extraChargePerPerson.toLocaleString('en-IN')} × {nights})
                    </span>
                    <span>₹{extraGuestTotal.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className={styles.calcRow}>
                  <span>Taxes &amp; GST ({gstPercent}%)</span>
                  <span>₹{gstAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className={styles.calcTotal}>
                  <span>Total Estimated</span>
                  <strong>₹{grandTotal.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              {/* Book Button */}
              <a href={bookingUrl} className={styles.bookNowBtn}>
                Book Now Online
              </a>

              {/* WhatsApp Quick Direct Button */}
              <a
                href={`https://wa.me/${RESORT_DATA.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappReserveBtn}
              >
                <MessageCircle size={16} />
                <span>Reserve via WhatsApp</span>
              </a>

              <div className={styles.bookingAssurance}>
                <div className={styles.assureItem}>
                  <CheckCircle2 size={13} color="#10B981" />
                  <span>Zero hidden fees • Verified Direct Resort Rates</span>
                </div>
                <div className={styles.assureItem}>
                  <ShieldCheck size={13} color="#10B981" />
                  <span>Instant Booking Confirmation via BookOne</span>
                </div>
              </div>

              {/* Direct Desk Call */}
              <div className={styles.helpRow}>
                <span>Need quick help?</span>
                <a href={`tel:${RESORT_DATA.phone.replace(/\s+/g, '')}`}>
                  <Phone size={13} /> {RESORT_DATA.formattedPhone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Recommended Rooms */}
        {similarRooms.length > 0 && (
          <div className={styles.similarSection}>
            <div className={styles.similarHeader}>
              <h3 className={styles.similarTitle}>Other Recommended Cottages</h3>
              <Link href="/rooms" className={styles.viewAllRoomsLink}>
                <span>View All Rooms</span>
                <ArrowRight size={15} />
              </Link>
            </div>
            <div className={styles.similarGrid}>
              {similarRooms.map((simRoom) => (
                <RoomCard key={simRoom.id} room={simRoom} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
