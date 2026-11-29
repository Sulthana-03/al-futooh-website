import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { intro } from '@/lib/content';
import { getT, localize, type Lang } from '@/lib/i18n';

export default function About({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <section className="section" id="about">
      <div className="wrap split">
        <figure className="split__media">
          <Image src="/images/about/kuwait.webp" width={1100} height={735} alt={t('Kuwait City skyline')} sizes="(max-width: 820px) 100vw, 600px" />
          <figcaption>
            <b>2001</b> {t('Serving drivers and businesses')}
          </figcaption>
        </figure>
        <div>
          <p className="eyebrow">{t('Who we are')}</p>
          <h2>{t(intro.title)}</h2>
          <p>{t(intro.text)}</p>
          <ul className="ticks">
            {intro.points.map((p) => (
              <li key={p}>
                <Icon name="check" /> {t(p)}
              </li>
            ))}
          </ul>
          <dl className="stats">
            {intro.stats.map((s) => (
              <div key={s.label}>
                <dt>{t(s.label)}</dt>
                <dd>
                  <bdi dir="ltr">{s.value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
          <Link className="btn btn--solid" href={localize(lang, '/about')}>
            {t('About the group')} <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
