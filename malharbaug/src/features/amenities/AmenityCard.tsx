import Link from 'next/link';
import type { Amenity } from '@/types';

interface AmenityCardProps {
  amenity: Amenity;
}

export default function AmenityCard({ amenity }: AmenityCardProps) {
  return (
    <Link
      href={`/amenities/${amenity.slug}`}
      className="block rounded-2xl border border-brand-100 bg-white p-6 text-center transition-shadow duration-200 hover:shadow-lg dark:border-brand-800/30 dark:bg-earth-800"
    >
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-600 dark:bg-brand-900/40">
        <iconify-icon icon={amenity.icon} width="24" height="24"></iconify-icon>
      </div>
      <h3 className="font-sans text-sm font-semibold text-earth-900 dark:text-white">
        {amenity.title}
      </h3>
      {amenity.price && (
        <span className="mt-1.5 inline-block rounded-full bg-brand-50 px-3 py-0.5 font-sans text-xs font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
          {amenity.price}
        </span>
      )}
      <p className="mt-2 font-sans text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
        {amenity.description}
      </p>
    </Link>
  );
}
