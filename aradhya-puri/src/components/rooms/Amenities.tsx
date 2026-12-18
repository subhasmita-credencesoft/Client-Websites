import type { Service } from '@/data/rooms';
import { CheckIcon } from '@/components/ui/Icons';
import s from './Amenities.module.scss';

export function Amenities({ items }: { items: Service[] }) {
  return (
    <ul className={s.grid}>
      {items.map(item => (
        <li key={item.name} className={s.item}>
          <CheckIcon size={18} />
          <span>{item.name}</span>
        </li>
      ))}
    </ul>
  );
}
