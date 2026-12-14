import { Fragment, type ReactNode } from 'react';
import s from './PageHeader.module.scss';

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  backgroundImage: string;
  position?: string;
  actions?: ReactNode;
}

export function PageHeader({ eyebrow, title, lead, backgroundImage, position = '50%', actions }: PageHeaderProps) {
  const words = title.split(' ');
  return (
    <header className={s.header}>
      <div className={s.photo} style={{ backgroundImage, backgroundPosition: `center ${position}` }} />
      <div className={s.tint} aria-hidden="true" />

      <div className={s.content}>
        {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
        <h1 className={s.title} aria-label={title}>
          {words.map((word, i) => (
            <Fragment key={`${word}-${i}`}>
              <span className={s.word} aria-hidden="true">
                <span className={s.inner} style={{ animationDelay: `${200 + i * 90}ms` }}>
                  {word}
                </span>
              </span>{' '}
            </Fragment>
          ))}
        </h1>
        {lead && <p className={s.lead}>{lead}</p>}
        {actions && <div className={s.actions}>{actions}</div>}
      </div>
    </header>
  );
}
