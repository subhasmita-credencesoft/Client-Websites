import styles from '@/styles/SectionLabel.module.scss';

export default function SectionLabel({
  eyebrow,
  title,
  headingId,
}: {
  eyebrow: string;
  title: string;
  headingId?: string;
}) {
  return (
    <div>
      <p className={`caption ${styles.eyebrow}`}>{eyebrow}</p>
      <h2 id={headingId} className="h2" style={{ marginTop: 8 }}>
        {title}
      </h2>
    </div>
  );
}
