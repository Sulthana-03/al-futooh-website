import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import { site } from '@/lib/content';

/** heading: false when the page has its own main heading further down. */
type Props = { title: string; image: string; parents?: { label: string; href: string }[]; heading?: boolean };

/** Title banner with breadcrumbs, used at the top of every inner page. */
export default function PageBanner({ title, image, parents = [], heading = true }: Props) {
  const Title = heading ? 'h1' : 'p';
  // the same trail in the form search engines read
  const trail = [{ label: 'Home', href: '/' }, ...parents, { label: title, href: '' }];
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, i) => ({ '@type': 'ListItem', position: i + 1, name: step.label, ...(step.href ? { item: `${site.url}${step.href === '/' ? '' : step.href}` } : {}) })),
  };
  return (
    <section className="banner">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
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
