import Image from 'next/image';
import Link from 'next/link';
import styles from '@/styles/RoomCard.module.scss';
import { RoomCategory } from '@/types';
import { trackEvent } from '@/services/analytics';

interface RoomCardProps {
  room: RoomCategory;
  headingLevel?: 'h2' | 'h3';
}

export default function RoomCard({ room, headingLevel = 'h3' }: RoomCardProps) {
  const Heading = headingLevel;

  return (
    <article className={styles.card} data-reveal data-reveal-stagger>
      <div className={styles.imageWrap}>
        <Image
          src={room.image}
          alt={`${room.name} with ${room.beds} at Baibhab Resorts & Conventions, Phulnakhara Bhubaneswar`}
          className={styles.image}
          loading="lazy"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className={styles.overlay} aria-hidden="true" />
        <span className={styles.priceBadge}>
          &#8377;{room.price.toLocaleString('en-IN')}
          <span className={styles.priceBadgeUnit}>{room.priceUnit}</span>
        </span>
      </div>
      <div className={styles.body}>
        <Heading className={styles.name}>{room.name}</Heading>
        <p className={styles.subtitle}>{room.subtitle}</p>
        <div className={styles.specs}>
          <span className={styles.specChip}>{room.beds}</span>
          <span className={styles.specChip}>{room.size}</span>
          <span className={styles.specChip}>{room.capacity}</span>
        </div>
        <div className={styles.actions}>
          {room.ctaHref.startsWith('http') ? (
            <a
              href={room.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              onClick={() =>
                trackEvent('booking_click', {
                  room_name: room.name,
                  link_location: 'room_card',
                  destination_url: room.ctaHref,
                })
              }
            >
              {room.ctaLabel}
            </a>
          ) : (
            <Link href={room.ctaHref} className="btn btn-primary">
              {room.ctaLabel}
            </Link>
          )}
          <Link href={`/stay/${room.slug}`} className="btn btn-outline">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
