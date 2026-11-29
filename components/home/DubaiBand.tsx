import Image from 'next/image';
import Icon from '@/components/ui/Icon';
import { site } from '@/lib/content';
import { getT, type Lang } from '@/lib/i18n';

export default function DubaiBand({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <section className="parts">
      <Image src="/images/hero/parts.webp" alt="" fill sizes="100vw" />
      <div className="wrap parts__content">
        <div className="parts__copy">
          <p className="eyebrow eyebrow--light">{t('Also in Dubai')}</p>
          <h2>{t('Looking for our Dubai operations?')}</h2>
          <p>{t('Visit Castrol Global for products and information beyond Kuwait.')}</p>
          <a className="btn btn--white btn--castrol" href={site.castrolGlobal} target="_blank" rel="noopener">
            <Image src="/images/brand/castrol-mark.webp" width={28} height={28} alt="" />
            {t('Castrol Global')} <Icon name="up-right" />
          </a>
        </div>
      </div>
    </section>
  );
}
