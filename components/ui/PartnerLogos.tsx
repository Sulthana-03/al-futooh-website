import Image from 'next/image';
import { partners } from '@/lib/content';
import { getT, type Lang } from '@/lib/i18n';

export default function PartnerLogos({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <ul className="logos">
      {partners.map((p) => (
        <li key={p.name}>
          <Image src={`/images/${p.image}.webp`} width={p.w} height={p.h} alt={t(p.name)} sizes="200px" />
        </li>
      ))}
    </ul>
  );
}
