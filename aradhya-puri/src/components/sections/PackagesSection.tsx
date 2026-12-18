'use client';

import Link from 'next/link';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { useAvailability, InventoryStatus } from '@/context/AvailabilityContext';
import { StayFields } from '@/components/rooms/StayFields';
import { formatINR } from '@/lib/utils';
import { CheckIcon, ArrowRightIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './PackagesSection.module.scss';

interface Props {
  showAll?: boolean;
  heading?: boolean;
}

export function PackagesSection({ showAll = false, heading = true }: Props) {
  const { rooms, loading, error } = useAvailability();
  const plans = rooms.flatMap(room => room.plans.map(plan => ({ room, plan })));
  return (
    <section className={s.section} aria-labelledby="packages-title">
      {heading && (
        <div className={s.head}>
          <SectionHeading
            id="packages-title"
            eyebrow="Room plans"
            title="Available rate plans"
            lead="Compare base rates for your selected dates before taxes and guest supplements."
          />
          {showAll && (
            <Link href="/packages" className={s.more}>
              All plans <ArrowRightIcon size={16} />
            </Link>
          )}
        </div>
      )}

      {!showAll && <StayFields />}
      <InventoryStatus />
      {!loading && !error && !!rooms.length && !plans.length && <p>No plans available for this stay.</p>}
      <div className={s.grid}>
        {plans.map(({ room, plan }, i) => (
          <Reveal key={room.id + plan.code} delay={i * 90}>
            <article className={s.card}>
              <div className={s.media}>
                <CoverPhoto asset={room.imageKey} />
                <span className={s.nights}>{formatINR(plan.total)} base</span>
              </div>
              <div className={s.body}>
                <h3>{room.name}</h3>
                <p className={s.tagline}>{plan.name}</p>
                <ul>
                  {plan.services.map((perk) => (
                    <li key={perk.name}>
                      <CheckIcon size={14} /> {perk.name}
                    </li>
                  ))}
                </ul>
                <Link href={room.href} className={s.cta}>View room &amp; rates</Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
