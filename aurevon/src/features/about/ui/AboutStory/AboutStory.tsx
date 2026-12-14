'use client';

import { STORY_PARAGRAPHS } from '@features/about/data/about.repo';
import { useBooking } from '@features/booking';
import { Parallax } from '@shared/motion/Parallax/Parallax';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { SectionHeading } from '@shared/ui/SectionHeading/SectionHeading';
import s from './AboutStory.module.scss';

interface Props {
  mainPhotoBg: string;
  accentPhotoBg: string;
}

export function AboutStory({ mainPhotoBg, accentPhotoBg }: Props) {
  const { availability } = useBooking();
  const paragraphs = availability?.businessDescription ? [availability.businessDescription] : STORY_PARAGRAPHS;

  return (
    <section className={s.section} aria-labelledby="about-title">
      <Reveal className={s.copy}>
        <SectionHeading id="about-title" eyebrow="Our story" title="A grand, comfortable stay on AIIMS Road" />
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Reveal>

      <div className={s.collage}>
        <Reveal className={s.big}>
          <Parallax speed={0.12} className={s.frame}>
            <div className={s.photo} style={{ backgroundImage: mainPhotoBg }} />
          </Parallax>
        </Reveal>
        <Reveal delay={150} className={s.small}>
          <Parallax speed={0.2} className={s.frame}>
            <div className={s.photo} style={{ backgroundImage: accentPhotoBg }} />
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
