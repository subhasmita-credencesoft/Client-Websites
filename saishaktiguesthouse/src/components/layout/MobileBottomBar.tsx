"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { SITE_CONFIG } from "@/config/site";
import styles from "./MobileBottomBar.module.css";

export default function MobileBottomBar() {
  return (
    <div className={styles.bar}>
      <a href={`tel:${SITE_CONFIG.phone}`} className={styles.item}>
        <Icon icon="lucide:phone" width={18} />
        <span>Call</span>
      </a>
      <a
        href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
        className={`${styles.item} ${styles.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon icon="lucide:message-circle" width={18} />
        <span>WhatsApp</span>
      </a>
      <Link href="/contact" className={`${styles.item} ${styles.book}`}>
        <Icon icon="lucide:calendar-check" width={18} />
        <span>Book Now</span>
      </Link>
    </div>
  );
}
