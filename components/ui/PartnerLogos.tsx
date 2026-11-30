import Image from 'next/image';
import { partners } from '@/lib/content';

export default function PartnerLogos() {
  return (
    <ul className="logos">
      {partners.map((p) => (
        <li key={p.name}>
          <Image src={`/images/${p.image}.webp`} width={p.w} height={p.h} alt={p.name} sizes="200px" />
        </li>
      ))}
    </ul>
  );
}
