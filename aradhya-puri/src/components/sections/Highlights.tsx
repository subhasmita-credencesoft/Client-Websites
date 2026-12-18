import { HIGHLIGHTS } from '@/data/content';
import { AmenityIcon } from '@/components/ui/AmenityIcon';
import { Reveal } from '@/components/ui/Reveal';
import s from './Highlights.module.scss';

export function Highlights() {
  return (
    <section className={s.section} aria-labelledby="why-title">
      <Reveal>
        <p className={s.eyebrow}>Why stay with us</p>
        <h2 id="why-title" className={s.title}>
          Simple, friendly and close to the sea
        </h2>
      </Reveal>

      <div className={s.grid}>
        {HIGHLIGHTS.map((item, i) => (
          <Reveal key={item.title} delay={i * 90}>
            <div className={s.card}>
              <span className={s.icon}>
                <AmenityIcon name={item.icon} size={26} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
