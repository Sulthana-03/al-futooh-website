import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';

/** heading: false when the page has its own main heading further down. */
type Props = { title: string; image: string; parents?: { label: string; href: string }[]; heading?: boolean };

/** Title banner with breadcrumbs, used at the top of every inner page. */
export default function PageBanner({ title, image, parents = [], heading = true }: Props) {
  const Title = heading ? 'h1' : 'p';
  return (
    <section className="banner">
      <Image src={`/images/${image}.webp`} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" />
      <div className="wrap banner__content">
        <p className="crumbs">
          {[{ label: 'Home', href: '/' }, ...parents].map((p) => (
            <Fragment key={p.href}>
              <Link href={p.href}>{p.label}</Link> /{' '}
            </Fragment>
          ))}
          {title}
        </p>
        <Title className="banner__title">{title}</Title>
      </div>
    </section>
  );
}
