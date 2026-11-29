import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import SectionHead from '@/components/ui/SectionHead';
import { news } from '@/lib/content';
import { getT, localize, type Lang } from '@/lib/i18n';

export default function News({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <section className="section section--alt" id="news">
      <div className="wrap">
        <SectionHead lang={lang} eyebrow="Latest news" title="Updates from the group" link={{ href: '/news', label: 'All news' }} />
        <div className="grid grid--3">
          {news.map((n) => (
            <Link key={n.slug} className="card" href={localize(lang, `/news#${n.slug}`)}>
              <Image className="card__img" src={`/images/${n.image}.webp`} width={n.width} height={n.height} alt="" sizes="(max-width: 820px) 100vw, 400px" style={{ objectPosition: n.position }} />
              <div className="card__body">
                <p className="meta">
                  <span className="tag">{t(n.tag)}</span> {t(n.date)}
                </p>
                <h3>{t(n.title)}</h3>
                <span className="more">
                  {t('Read more')} <Icon name="arrow" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
