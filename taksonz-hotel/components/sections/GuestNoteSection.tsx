import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { img } from "@/data/images";
import styles from "./GuestNoteSection.module.scss";

interface Props {
  white?: boolean;
}

export function GuestNoteSection({ white = false }: Props) {
  return (
    <section
      className={`section ${white ? "section--white" : ""}`}
      aria-labelledby="guest-note-heading"
    >
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.media}>
          <Photo
            src={img("guest-note")}
            alt="New Year 2027 message from Stephen Rodrigues, General Manager of Hotel Taksonz, Ludhiana thanking guests for choosing the hotel in 2026"
            sizes="(min-width: 768px) 440px, 92vw"
            objectFit="contain"
          />
        </Reveal>

        <Reveal delay={0.1} className={styles.copy}>
          <p className={styles.eyebrow}>A Note from Our General Manager</p>
          <h2 id="guest-note-heading">Welcoming 2027 with gratitude.</h2>

          <blockquote className={styles.letter}>
            <p className={styles.salutation}>Dear Guests,</p>
            <p>
              As we close the final chapter of 2026, we pause to thank you for choosing Hotel
              Taksonz, Ludhiana. Your trust, your feedback and your warm company have been the
              heart of our year.
            </p>
            <p>
              Our team has worked to make every stay comfortable, and we hope we met that goal
              each time you walked through our doors.
            </p>
            <p>
              As we step into 2027, we look forward to welcoming you again with even better
              experiences. May the New Year bring you happiness, success and many journeys ahead.
            </p>
          </blockquote>

          <footer className={styles.signoff}>
            <span>With warm regards,</span>
            <strong>Stephen Rodrigues</strong>
            <span>General Manager</span>
            <span>Hotel Taksonz, Ludhiana · Taksonz Group</span>
            <p className={styles.tagline}>Comfort Redefined. Service Unmatched.</p>
          </footer>
        </Reveal>
      </div>
    </section>
  );
}
