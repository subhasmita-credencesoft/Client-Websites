'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Star, Users, Maximize2, Waves, ArrowUpRight } from 'lucide-react';
import { Room } from '@/data/roomsData';
import { generateBookingEngineUrl } from '@/services/hotelApi';
import styles from './RoomCard.module.scss';

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  if (!room) return null;

  const safePrice = Number.isFinite(room.price) && room.price > 0 ? room.price : 4000;
  const safeOriginalPrice =
    Number.isFinite(room.originalPrice) && room.originalPrice > safePrice
      ? room.originalPrice
      : 0;
  const safeImages = Array.isArray(room.images) ? room.images : [];
  const primaryImage = safeImages[0] || '/images/facilities/pool-day.jpg';
  const safeBedLabel =
    typeof room.bedType === 'string' && room.bedType.trim()
      ? room.bedType.split('+')[0].trim()
      : 'King Size Bed';
  const ratePlansCount = Array.isArray(room.ratePlans) ? room.ratePlans.length : 0;
  const availableCount =
    typeof room.noOfAvailable === 'number' && Number.isFinite(room.noOfAvailable)
      ? room.noOfAvailable
      : room.inventoryCount;
  const availStatus = room.availabilityStatus || 'Open';

  return (
    <div className={styles.card}>
      {/* Media Box */}
      <div className={styles.mediaBox}>
        <img
          src={primaryImage}
          alt={room.title || 'Tarangan Resort Accommodation'}
          className={styles.imageLayer}
          loading="lazy"
          onError={(e) => {
            if (!e.currentTarget.dataset.fallbackApplied) {
              e.currentTarget.dataset.fallbackApplied = '1';
              e.currentTarget.src = '/images/facilities/pool-day.jpg';
            }
          }}
        />
        <div className={styles.imageOverlay} />

        {/* Top Badges */}
        <div className={styles.topRow}>
          <div className={styles.pricePill}>
            <span className={styles.priceAmount}>₹{safePrice.toLocaleString('en-IN')}</span>
            <span className={styles.pricePerNight}>/night</span>
            {safeOriginalPrice > safePrice && (
              <span className={styles.originalPrice}>
                ₹{safeOriginalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <button
            type="button"
            className={`${styles.heartBtn} ${isLiked ? styles.activeHeart : ''}`}
            onClick={(e) => {
              e.preventDefault();
              setIsLiked(!isLiked);
            }}
            aria-label={isLiked ? 'Remove from favorites' : 'Save to favorites'}
          >
            <Heart size={16} fill={isLiked ? '#FF4D5E' : 'none'} color={isLiked ? '#FF4D5E' : '#FFFFFF'} />
          </button>
        </div>

        {/* Category & Live Availability Badges */}
        <div className={styles.categoryBadge}>{room.category}</div>
        {availableCount > 0 && (
          <div className={styles.availabilityBadge}>
            <span className={styles.availDot} />
            <span>
              {availableCount} Left • {availStatus}
            </span>
          </div>
        )}
      </div>

      {/* Card Info Details */}
      <div className={styles.cardContent}>
        {/* Rating & Capacity Row */}
        <div className={styles.metaRow}>
          <div className={styles.ratingBadge}>
            <Star size={14} fill="#F7C325" color="#F7C325" />
            <span className={styles.score}>{room.rating}</span>
            <span className={styles.reviews}>({room.reviewsCount})</span>
          </div>

          <div className={styles.capacityBadge}>
            <Users size={14} />
            <span>Up to {room.maxGuests} guests</span>
          </div>
        </div>

        {/* Title */}
        <h3 className={styles.title}>
          <Link href={`/rooms/${room.slug}`}>{room.title}</Link>
        </h3>

        {/* Subtitle / View */}
        <p className={styles.viewNote}>
          <Waves size={13} color="#C59A78" />
          <span>{room.view}</span>
        </p>

        <p className={styles.description}>{room.shortDescription}</p>

        {/* Key Features Chips */}
        <div className={styles.featuresChips}>
          <span className={styles.chip}>{safeBedLabel}</span>
          <span className={styles.chip}>
            {availableCount}/{room.inventoryCount || availableCount} Rooms
          </span>
          {ratePlansCount > 0 ? (
            <span className={styles.chip}>{ratePlansCount} Rate Plans</span>
          ) : (
            <span className={styles.chip}>Free Wi-Fi</span>
          )}
        </div>

        {/* Action Row */}
        <div className={styles.actionRow}>
          <Link href={`/rooms/${room.slug}`} className={styles.detailsBtn}>
            <span>View Details</span>
            <ArrowUpRight size={15} />
          </Link>
          <a
            href={generateBookingEngineUrl({ roomId: room.id })}
            className={styles.bookBtn}
          >
            Reserve
          </a>
        </div>
      </div>
    </div>
  );
}
