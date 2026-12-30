'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FAQS, faqsForProperty, type Faq } from '@/data/faq';
import { getProperty } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { cx } from '@/lib/utils';
import { ArrowRightIcon, PlusIcon } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './FaqSection.module.scss';

interface Props {
  items?: Faq[];
  /** show only the first N questions and a link to the full page */
  limit?: number;
  heading?: boolean;
}

export function FaqSection({ items, limit, heading = true }: Props) {
  const booking = useBooking();
  const selectedProperty = getProperty(booking.propertySlug);
  const resolvedItems = items ?? (booking.isPropertyScoped ? faqsForProperty(selectedProperty.slug) : FAQS);
  const [open, setOpen] = useState<number | null>(0);
  const list = limit ? resolvedItems.slice(0, limit) : resolvedItems;

  return (
    <section className={s.section} aria-labelledby="faq-title">
      {heading && (
        <div className={s.side}>
          <SectionHeading
            id="faq-title"
            eyebrow="Good to know"
            title="Questions, answered"
            lead={`Can't find what you need? Call ${selectedProperty.name} on ${selectedProperty.phone}, open 24 hours.`}
          />
          {limit && (
            <Link href={booking.hrefFor('/faq')} className={s.more}>
              All questions <ArrowRightIcon size={16} />
            </Link>
          )}
        </div>
      )}

      <div className={cx(s.list, !heading && s.wide)}>
        {list.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className={cx(s.item, isOpen && s.open)}>
              <h3>
                <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                  <span>{item.q}</span>
                  <PlusIcon size={20} />
                </button>
              </h3>
              <div id={`faq-${i}`} className={s.panel} role="region">
                <div>
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
