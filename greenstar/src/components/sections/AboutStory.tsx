'use client';

import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { Parallax } from '@/components/ui/Parallax';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getProperty, PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import s from './AboutStory.module.scss';

export function AboutStory() {
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const selectedProperty = getProperty(booking.propertySlug);
  const isPremium = scoped && selectedProperty.slug === PROPERTIES[1].slug;

  return (
    <section className={s.section} aria-labelledby="about-title">
      <Reveal className={s.copy}>
        <SectionHeading
          id="about-title"
          eyebrow={scoped ? selectedProperty.name : 'Our story'}
          title="Comfort that does not cost the earth"
        />
        {scoped ? (
          <>
            <p>{selectedProperty.about}</p>
            <p>
              {isPremium
                ? 'Located at Plot No. 789/1328 near SUM Hospital Road in Durga Madhab Nagar, Shampur, it offers free, fast Wi-Fi, free parking, air-conditioned rooms with satellite TV, an in-house restaurant, The Sky Lantern open-air dining, power backup and CCTV.'
                : 'Located at Plot No. 223/8 in Forest Park near Biju Patnaik International Airport, it offers free, fast Wi-Fi, free parking, air-conditioned rooms with satellite TV, an in-house restaurant, power backup and CCTV.'}
            </p>
            <p>
              We invite you to visit {selectedProperty.name} once. Many guests make it their regular stay in Bhubaneswar.
            </p>
          </>
        ) : (
          <>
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
          </>
        )}
      </Reveal>

      <div className={s.collage}>
        <Reveal className={s.big}>
          <Parallax speed={0.12} className={s.frame}>
            <div className={s.photo} style={{ isolation: 'isolate' }}>
              <CoverPhoto asset={isPremium ? 'premiumRoom01' : 'hotel1'} />
            </div>
          </Parallax>
        </Reveal>
        <Reveal delay={150} className={s.small}>
          <Parallax speed={0.2} className={s.frame}>
            <div className={s.photo} style={{ isolation: 'isolate' }}>
              <CoverPhoto asset={isPremium ? 'premiumHall' : 'hotel2'} />
            </div>
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
