import Image from 'next/image';
import Icon from './Icon';

/** heading: false when the page has its own main heading further down. */
type Props = { title: string; image: string; target: string; heading?: boolean };

/** Centred title banner with an arrow that scrolls down to the content. */
export default function CenterBanner({ title, image, target, heading = true }: Props) {
  const Title = heading ? 'h1' : 'p';
  return (
    <section className="center-banner">
      <Image src={`/images/${image}.webp`} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" />
      <Title className="center-banner__title">{title}</Title>
      <a href={`#${target}`} aria-label="Scroll to the content">
        <Icon name="down" />
      </a>
    </section>
  );
}
