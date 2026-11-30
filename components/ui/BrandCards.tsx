import Image from 'next/image';
import Icon from './Icon';
import SmartLink from './SmartLink';
import { brands } from '@/lib/content';

export default function BrandCards() {
  return (
    <div className="grid grid--4">
      {brands.map((b) => (
        <SmartLink key={b.slug} className="card" href={`/products/${b.slug}`}>
          <Image className="card__img card__img--brand" src={`/images/brands/${b.slug}.webp`} width={615} height={522} alt={`${b.name} products`} sizes="(max-width: 1024px) 50vw, 300px" />
          <div className="card__body">
            <span className="tag">{b.tag}</span>
            <h3>{b.name}</h3>
            <p>{b.short}</p>
            <span className="more">
              View details <Icon name="arrow" />
            </span>
          </div>
        </SmartLink>
      ))}
    </div>
  );
}
