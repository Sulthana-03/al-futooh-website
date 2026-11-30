import Image from 'next/image';
import Link from 'next/link';
import Icon from './Icon';

type Card = { href: string; name: string; image: string; tag?: string; text?: string; more: string };

/** Grid of products, or of a product's types. */
export default function ProductCards({ cards }: { cards: Card[] }) {
  return (
    <div className={`grid grid--4${cards.length === 3 ? ' grid--3' : ''}`}>
      {cards.map((c) => (
        <Link key={c.href} className="card" href={c.href}>
          <Image className="card__img card__img--brand" src={`/images/${c.image}.webp`} width={615} height={522} alt={c.name} sizes={cards.length === 3 ? '(max-width: 1024px) 50vw, 400px' : '(max-width: 1024px) 50vw, 300px'} />
          <div className="card__body">
            {c.tag && <span className="tag">{c.tag}</span>}
            <h3>{c.name}</h3>
            {c.text && <p>{c.text}</p>}
            <span className="more">
              {c.more} <Icon name="arrow" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
