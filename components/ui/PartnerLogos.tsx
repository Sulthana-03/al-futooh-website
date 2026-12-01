import Image from 'next/image';
import { partners } from '@/lib/content';

export default function PartnerLogos() {
  return (
    <ul className="logos">
      {partners.map((p) => (
        <li key={p.name}>
          <Image src={`/images/${p.image}.webp`} width={p.w} height={p.h} alt={p.name} style={{ maxWidth: `min(100%, ${Math.min(p.w, 256) / 1.28}px)` }} />
        </li>
      ))}
    </ul>
  );
}
