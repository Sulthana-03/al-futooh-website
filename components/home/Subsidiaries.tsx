import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import SectionHead from '@/components/ui/SectionHead';
import { subsidiaries } from '@/lib/content';
import { getT, localize, type Lang } from '@/lib/i18n';

export default function Subsidiaries({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <section className="section section--dark" id="subsidiaries">
      <div className="wrap">
        <SectionHead lang={lang} eyebrow="Subsidiaries" title="The wider Al Futooh family" link={{ href: '/subsidiaries', label: 'All subsidiaries' }} />
        <div className="grid grid--4">
          {subsidiaries.map((s) => (
            <Link key={s.slug} className="card" href={localize(lang, `/subsidiaries#${s.slug}`)}>
              <Image className="card__img" src={`/images/subsidiaries/${s.slug}.webp`} width={288} height={519} alt={t(s.name)} sizes="(max-width: 1024px) 50vw, 300px" />
              <div className="card__body">
                <h3>{t(s.name)}</h3>
                <p>{t(s.short)}</p>
                <span className="more">
                  {t('View details')} <Icon name="arrow" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
