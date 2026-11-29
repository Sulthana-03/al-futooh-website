import Icon from '@/components/ui/Icon';
import SectionHead from '@/components/ui/SectionHead';
import { strengths } from '@/lib/content';
import { getT, type Lang } from '@/lib/i18n';

export default function WhyUs({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <section className="section" id="why">
      <div className="wrap">
        <SectionHead lang={lang} eyebrow="Why Al Futooh" title="Built on trust since 2001" />
        <ul className="features">
          {strengths.map((s) => (
            <li key={s.title}>
              <span className="badge">
                <Icon name={s.icon} />
              </span>
              <div>
                <h3>{t(s.title)}</h3>
                <p>{t(s.text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
