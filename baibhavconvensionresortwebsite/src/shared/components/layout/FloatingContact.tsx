'use client';

import styles from '@/styles/FloatingContact.module.scss';
import { SITE } from '@/config';
import { trackEvent } from '@/services/analytics';

export default function FloatingContact() {
  return (
    <div className={styles.stack} aria-label="Quick contact">
      <a
        className={`${styles.button} ${styles.call}`}
        href={`tel:+${SITE.phoneReservationsRaw}`}
        aria-label={`Call ${SITE.phoneReservations}`}
        onClick={() =>
          trackEvent('phone_click', {
            phone_number: SITE.phoneReservations,
            link_location: 'floating_contact',
          })
        }
      >
        <iconify-icon icon="solar:phone-calling-rounded-bold" width="22" aria-hidden="true" />
      </a>
      <a
        className={`${styles.button} ${styles.whatsapp}`}
        href={`https://wa.me/${SITE.whatsappRaw}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        onClick={() =>
          trackEvent('whatsapp_click', {
            link_location: 'floating_contact',
          })
        }
      >
        <iconify-icon icon="simple-icons:whatsapp" width="24" aria-hidden="true" />
      </a>
    </div>
  );
}
