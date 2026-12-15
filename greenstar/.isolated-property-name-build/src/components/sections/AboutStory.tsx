import { bg } from '@/data/assets';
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
          title="Comfort that does not cost the earth"
        />
        <p>
          The Greenstar Inn runs two hotels in Bhubaneswar: The Greenstar Inn in Forest Park, about 1 km from Biju Patnaik International Airport, and The Greenstar Inn
          Premium on SUM Hospital Road in Durga Madhab Nagar, Shampur.
        </p>
        <p>
          Both offer free, fast Wi-Fi, free parking, air-conditioned rooms with satellite TV, an in-house restaurant, power backup and CCTV. It is a simple,
          budget-friendly stay for travellers, families and hospital visitors.
        </p>
        <p>
          We invite you to visit once. Many guests then make it their regular stay in the city.
        </p>
      </Reveal>

      <div className={s.collage}>
        <Reveal className={s.big}>
          <Parallax speed={0.12} className={s.frame}>
            <div className={s.photo} style={{ backgroundImage: bg('hotel1', 1400) }} />
          </Parallax>
        </Reveal>
        <Reveal delay={150} className={s.small}>
          <Parallax speed={0.2} className={s.frame}>
            <div className={s.photo} style={{ backgroundImage: bg('hotel2', 1000) }} />
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
