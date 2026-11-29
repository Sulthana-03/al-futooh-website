import Image from 'next/image';
import SectionHead from '@/components/ui/SectionHead';
import { markets } from '@/lib/content';
import { getT, type Lang } from '@/lib/i18n';

export default function Markets({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <section className="section" id="markets">
      <div className="wrap">
        <SectionHead lang={lang} eyebrow="Markets we serve" title="Built around how you drive" />
        <div className="grid grid--4">
          {markets.map((m) => (
            <article key={m.name} className="card card--static">
              <Image className={`card__img card__img--${m.fit}`} src={`/images/${m.image}.webp`} width={m.width} height={m.height} alt={t(m.name)} sizes="(max-width: 1024px) 50vw, 300px" />
              <div className="card__body">
                <h3>{t(m.name)}</h3>
                <p>{t(m.text)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
