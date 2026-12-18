import { BookNow } from '@/components/ui/BookNow';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { SITE } from '@/data/site';
import { Reveal } from '@/components/ui/Reveal';
import { PhoneIcon } from '@/components/ui/Icons';
import s from './CtaBand.module.scss';

export function CtaBand() {
  return (
    <section className={s.section}>
      <Reveal>
        <div className={s.band}>
          <CoverPhoto asset="entrance" position="55%" />
          <div className={s.overlay} />
          <div className={s.content}>
            <h2>Plan your stay in Puri</h2>
            <p>Check availability and book on BookOne, or call our front desk.</p>
            <div className={s.actions}>
              <BookNow className={s.call} />
              <a href={SITE.phoneHref} className={s.ghost}>
                <PhoneIcon size={16} /> {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
