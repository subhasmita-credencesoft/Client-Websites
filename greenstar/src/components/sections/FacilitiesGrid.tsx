import type { AmenityIcon as AmenityKey } from '@/data/site';
import { AmenityIcon } from '@/components/ui/AmenityIcon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './FacilitiesGrid.module.scss';

const FACILITIES: Array<{ icon: AmenityKey; title: string; text: string }> = [
  { icon: 'food', title: 'In-house restaurant', text: 'Eat on site, with the open-air Sky Lantern at The Greenstar Inn Premium.' },
  { icon: 'wifi', title: 'Free, fast Wi-Fi', text: 'Stay connected for work, flight updates and video calls home.' },
  { icon: 'tv', title: 'Satellite and cable TV', text: 'A TV in your room for the end of a long day.' },
  { icon: 'ac', title: 'Air conditioning', text: 'Stay cool through Bhubaneswar’s hot, humid summers.' },
  { icon: 'coffee', title: 'Coffee machine', text: 'A hot cup whenever you need one, and a kitchen on site.' },
  { icon: 'parking', title: 'Free car parking', text: 'Park at the hotel at no extra charge.' },
  { icon: 'card', title: 'Card payment', text: 'Pay by card as well as cash.' },
  { icon: 'power', title: 'Power backup', text: 'Lights, fans and AC stay on through power cuts.' },
  { icon: 'safety', title: 'CCTV and fire safety', text: 'CCTV cameras and fire extinguishers keep the premises safe.' },
];

const GOOD_TO_KNOW = [
  'Rooms have a geyser for hot water.',
  'Both hotels are listed as couple friendly. Please carry valid ID for every guest.',
  'The Greenstar Inn near the airport is for Indian nationals only.',
  'Check-in starts at 12:00 PM. Check-out is 11:00 AM at The Greenstar Inn and 10:00 AM at The Greenstar Inn Premium. Early check-in and late check-out depend on availability.',
  'The Greenstar Inn Premium lists enhanced cleaning measures.',
  'Read the Refunds & Cancellation Policy on the hotel website before you book.',
];

export function FacilitiesGrid() {
  return (
    <section className={s.section} aria-labelledby="facilities-title">
      <SectionHeading
        id="facilities-title"
        eyebrow="Facilities"
        title="Comfort, done properly"
        lead="The essentials for an easy stay in Bhubaneswar, with no fuss and no surprises."
      />

      <div className={s.grid}>
        {FACILITIES.map((item, i) => (
          <Reveal key={item.title} delay={(i % 3) * 90}>
            <article className={s.card}>
              <span className={s.icon}>
                <AmenityIcon name={item.icon} size={28} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <aside className={s.know}>
          <h3>Good to know</h3>
          <ul>
            {GOOD_TO_KNOW.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </aside>
      </Reveal>
    </section>
  );
}
