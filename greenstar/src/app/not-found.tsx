import Link from 'next/link';
import { PageHeader } from '@/components/layout/PageHeader';
import s from './not-found.module.scss';

export default function NotFound() {
  return (
    <div className={s.wrap}>
      <PageHeader image="slide1" position="62%" eyebrow="404" title="Page not found" lead="We could not find the page you were looking for." />
      <div className={s.actions}>
        <Link href="/" className={s.home}>
          Back to home
        </Link>
        <Link href="/rooms" className={s.rooms}>
          Browse rooms
        </Link>
      </div>
    </div>
  );
}
