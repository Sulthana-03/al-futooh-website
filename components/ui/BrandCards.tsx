import Image from 'next/image';
import Icon from './Icon';
import SmartLink from './SmartLink';
import { brands } from '@/lib/content';
import { getT, type Lang } from '@/lib/i18n';

export default function BrandCards({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <div className="grid grid--4">
      {brands.map((b) => (
        <SmartLink lang={lang} key={b.slug} className="card" href={`/products/${b.slug}`}>
          <Image className="card__img card__img--brand" src={`/images/brands/${b.slug}.webp`} width={615} height={522} alt={t(`${b.name} products`)} sizes="(max-width: 1024px) 50vw, 300px" />
          <div className="card__body">
            <span className="tag">{t(b.tag)}</span>
            <h3>{t(b.name)}</h3>
            <p>{t(b.short)}</p>
            <span className="more">
              {t('View details')} <Icon name="arrow" />
            </span>
          </div>
        </SmartLink>
      ))}
    </div>
  );
}
