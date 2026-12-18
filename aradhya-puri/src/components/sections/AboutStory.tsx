import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { Parallax } from '@/components/ui/Parallax';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './AboutStory.module.scss';

export function AboutStory() {
  return (
    <section className={s.section} aria-labelledby="about-title">
      <Reveal className={s.copy}>
        <SectionHeading
          id="about-title"
          eyebrow="Our story"
          title="A quiet corner of Puri, welcoming guests since 2017"
        />
        <p>
          Hotel Aradhya sits at Baliapanda, on Lighthouse Lane, a few minutes from the sea. We started with a simple idea: give travellers a clean,
          comfortable, fairly priced room close to the beach and let the town do the rest.
        </p>
        <p>
          Today our guests are pilgrims on their way to Shree Jagannath, families on a school holiday, friends chasing sunrise and couples looking for a slow
          weekend. Many tell us the staff is what they remember most, and that is the part we will never compromise on.
        </p>
        <p>
          We do not try to be a resort. We try to be the kind of place where the front desk knows which auto driver to call, which stall serves the best
          chhena poda and when to leave for Konark to beat the heat.
        </p>
      </Reveal>

      <div className={s.collage}>
        <Reveal className={s.big}>
          <Parallax speed={0.12} className={s.frame}>
            <div className={s.photo}>
              <CoverPhoto asset="front" />
            </div>
          </Parallax>
        </Reveal>
        <Reveal delay={150} className={s.small}>
          <Parallax speed={0.2} className={s.frame}>
            <div className={s.photo}>
              <CoverPhoto asset="lobby" />
            </div>
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
