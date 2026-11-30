import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';

type Props = { title: string; image: string; parents?: { label: string; href: string }[] };

/** Title banner with breadcrumbs, used at the top of every inner page. */
export default function PageBanner({ title, image, parents = [] }: Props) {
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
        <h1>{title}</h1>
      </div>
    </section>
  );
}
