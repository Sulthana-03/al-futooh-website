import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import { getT, localize, type Lang } from '@/lib/i18n';

type Props = { lang: Lang; title: string; image: string; parents?: { label: string; href: string }[] };

/** Title banner with breadcrumbs, used at the top of every inner page. */
export default function PageBanner({ lang, title, image, parents = [] }: Props) {
  const t = getT(lang);
  return (
    <section className="banner">
      <Image src={`/images/${image}.webp`} alt="" fill sizes="100vw" loading="eager" fetchPriority="high" />
      <div className="wrap banner__content">
        <p className="crumbs">
          {[{ label: 'Home', href: '/' }, ...parents].map((p) => (
            <Fragment key={p.href}>
              <Link href={localize(lang, p.href)}>{t(p.label)}</Link> /{' '}
            </Fragment>
          ))}
          {t(title)}
        </p>
        <h1>{t(title)}</h1>
      </div>
    </section>
  );
}
