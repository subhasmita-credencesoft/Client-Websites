import type { ReactNode } from 'react';
import { cx } from '@/lib/utils';
import s from './SectionHeading.module.scss';

interface Props {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  /** white text for dark backgrounds */
  light?: boolean;
  center?: boolean;
  id?: string;
}

export function SectionHeading({ eyebrow, title, lead, light, center, id }: Props) {
  return (
    <div className={cx(s.head, light && s.light, center && s.center)}>
      {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
      <h2 id={id} className={s.title}>
        {title}
      </h2>
      {lead && <p className={s.lead}>{lead}</p>}
    </div>
  );
}
