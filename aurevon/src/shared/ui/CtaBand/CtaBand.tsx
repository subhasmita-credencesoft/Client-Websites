import Link from 'next/link';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { PhoneIcon } from '@shared/ui/Icons/Icons';
import s from './CtaBand.module.scss';

export interface CtaBandProps {
  backgroundImage: string;
  heading: string;
  description: string;
  phone: string;
  phoneHref: string;
  secondaryHref: string;
  secondaryLabel: string;
}

export function CtaBand({
  backgroundImage,
  heading,
  description,
  phone,
  phoneHref,
  secondaryHref,
  secondaryLabel,
}: CtaBandProps) {
  return (
    <section className={s.section}>
      <Reveal>
        <div className={s.band} style={{ backgroundImage }}>
          <div className={s.overlay} />
          <div className={s.content}>
            <h2>{heading}</h2>
            <p>{description}</p>
            <div className={s.actions}>
              <a href={phoneHref} className={s.call}>
                <PhoneIcon size={16} /> {phone}
              </a>
              <Link href={secondaryHref} className={s.ghost}>
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
