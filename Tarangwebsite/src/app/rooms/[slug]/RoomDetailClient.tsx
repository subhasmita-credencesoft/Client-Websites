'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
  generateBookingEngineUrl,
} from '@/services/hotelApi';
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
  const router = useRouter();
  const { rooms, loading } = useHotelRooms({
    initialRooms: initialRoom ? [initialRoom, ...initialSimilarRooms] : undefined,
  });

  const room =
    propRoom ||
    initialRoom ||
    (slug ? getRoomBySlugOrId(slug, rooms) : undefined);

  const similarRooms =
    propSimilarRooms && propSimilarRooms.length > 0
      ? propSimilarRooms
      : initialSimilarRooms && initialSimilarRooms.length > 0
      ? initialSimilarRooms
      : rooms.filter((r) => r.id !== room?.id).slice(0, 3);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [isBooked, setIsBooked] = useState(false);
  const bookTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setCheckIn(getTodayDateString());
    setCheckOut(getTomorrowDateString());
    return () => {
      if (bookTimerRef.current) {
        clearTimeout(bookTimerRef.current);
      }
    };
  }, []);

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

  const roomPrice =
    room && Number.isFinite(room.price) && room.price > 0 ? room.price : 0;
  const totalPrice = roomPrice * nights;

  const handleBookNow = () => {
    if (!room) return;
    setIsBooked(true);
    if (bookTimerRef.current) {
      clearTimeout(bookTimerRef.current);
    }
    bookTimerRef.current = setTimeout(() => {
      router.push(
        `/booking?room=${encodeURIComponent(room.id)}&checkIn=${encodeURIComponent(
          checkIn
        )}&checkOut=${encodeURIComponent(checkOut)}&adults=${guests}`
      );
    }, 300);
  };

  const whatsappMessage = room
    ? encodeURIComponent(
        `Hello Tarangan Resort! I would like to book the *${room.title}* from ${checkIn} to ${checkOut} (${nights} nights) for ${guests} guests. Please confirm availability!`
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
              <h2 className={styles.sectionTitle}>About this Cottage</h2>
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
              <h3 className={styles.subTitle}>Included Amenities</h3>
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

            {/* Check-In / Check-Out Policies */}
            <div className={styles.contentSection}>
              <h3 className={styles.subTitle}>Stay Policies</h3>
              <div className={styles.policyGrid}>
                <div className={styles.policyItem}>
                  <strong>Check-in:</strong> {RESORT_DATA.policies.checkInTime}
                </div>
                <div className={styles.policyItem}>
                  <strong>Check-out:</strong> {RESORT_DATA.policies.checkOutTime}
                </div>
                <div className={styles.policyItem}>
                  <strong>Pets:</strong> {RESORT_DATA.policies.petPolicy}
                </div>
                <div className={styles.policyItem}>
                  <strong>Cancellation:</strong> {RESORT_DATA.policies.cancellation}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Booking Card */}
          <div className={styles.rightCol}>
            <div className={styles.bookingCard}>
              {/* Header Price */}
              <div className={styles.priceHeader}>
                <div>
                  <span className={styles.currency}>₹</span>
                  <span className={styles.amount}>{roomPrice.toLocaleString('en-IN')}</span>
                  <span className={styles.perNight}> / night</span>
                </div>
                <div className={styles.ratingBadge}>
                  <Star size={14} fill="#F7C325" color="#F7C325" />
                  <span>{room.rating}</span>
                </div>
              </div>

              {/* Date Inputs */}
              <div className={styles.datePickerGrid}>
                <div className={styles.dateField}>
                  <label>
                    <Calendar size={13} /> Check-In
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>
                <div className={styles.dateField}>
                  <label>
                    <Calendar size={13} /> Check-Out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.guestSelector}>
                <label>
                  <Users size={14} /> Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value, 10))}
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} Guest{n > 1 ? 's' : ''} {n > room.maxGuests ? '(Extra charge)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Calculation Breakdown */}
              <div className={styles.calcBox}>
                <div className={styles.calcRow}>
                  <span>
                    ₹{roomPrice.toLocaleString('en-IN')} × {nights} night{nights > 1 ? 's' : ''}
                  </span>
                  <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className={styles.calcRow}>
                  <span>Taxes & GST (12%)</span>
                  <span>₹{Math.round(totalPrice * 0.12).toLocaleString('en-IN')}</span>
                </div>
                <div className={styles.calcTotal}>
                  <span>Total Estimated</span>
                  <strong>
                    ₹{(totalPrice + Math.round(totalPrice * 0.12)).toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>

              {/* Book Button */}
              <button
                type="button"
                className={`${styles.bookNowBtn} ${isBooked ? styles.bookedSuccess : ''}`}
                onClick={handleBookNow}
              >
                {isBooked ? 'Proceeding to Reservation ✓' : 'Book Now Online'}
              </button>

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

              {/* Direct Desk Call */}
              <a href={`tel:${RESORT_DATA.phone}`} className={styles.callDeskBtn}>
                <Phone size={14} />
                <span>Call Desk: {RESORT_DATA.formattedPhone}</span>
              </a>

              <p className={styles.noCardNeeded}>
                ✓ Zero hidden fees • Verified Direct Resort Rates • 24/7 Confirmation
              </p>
            </div>
          </div>
        </div>

        {/* Similar Recommended Rooms */}
        {similarRooms.length > 0 && (
          <div className={styles.similarSection}>
            <h3 className={styles.similarHeading}>Other Recommended Cottages</h3>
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
