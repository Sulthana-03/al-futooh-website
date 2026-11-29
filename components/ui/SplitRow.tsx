import Image from 'next/image';
import type { ReactNode } from 'react';
import Icon from './Icon';

type Props = {
  id?: string;
  image: { src: string; width: number; height: number; alt: string; position?: string };
  title: string;
  paragraphs: string[];
  points?: string[];
  variant?: 'cover' | 'contain' | 'portrait';
  children?: ReactNode;
  /** true for the first picture on a page, so it loads straight away */
  eager?: boolean;
};

/** Image beside text; every second row is mirrored by CSS. Text arrives already translated. */
export default function SplitRow({ id, image, title, paragraphs, points = [], variant = 'cover', eager = false, children }: Props) {
  return (
    <article className={`split row${variant === 'portrait' ? ' row--portrait' : ''}`} id={id}>
      <figure className={`split__media${variant === 'contain' ? ' split__media--contain' : ''}`}>
        <Image
          src={`/images/${image.src}.webp`}
          width={image.width}
          height={image.height}
          alt={image.alt}
          sizes="(max-width: 820px) 100vw, 600px"
          loading={eager ? 'eager' : 'lazy'}
          style={image.position ? { objectPosition: image.position } : undefined}
        />
      </figure>
      <div>
        <h2>{title}</h2>
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {points.length > 0 && (
          <ul className="ticks">
            {points.map((p) => (
              <li key={p}>
                <Icon name="check" /> {p}
              </li>
            ))}
          </ul>
        )}
        {children}
      </div>
    </article>
  );
}
