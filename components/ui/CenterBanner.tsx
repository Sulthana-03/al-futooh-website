import Image from 'next/image';
import Icon from './Icon';

type Props = { title: string; image: string; target: string };

/** Centred title banner with an arrow that scrolls down to the content. */
export default function CenterBanner({ title, image, target }: Props) {
  return (
    <section className="center-banner">
      <Image src={`/images/${image}.webp`} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" />
      <h1>{title}</h1>
      <a href={`#${target}`} aria-label="Scroll to the content">
        <Icon name="down" />
      </a>
    </section>
  );
}
