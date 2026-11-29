'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import Icon from '@/components/ui/Icon';
import PageBanner from '@/components/ui/PageBanner';
import { getT, localize } from '@/lib/i18n';

export default function NotFound() {
  const lang = /^\/ar(\/|$)/.test(usePathname()) ? 'ar' : 'en';
  const t = getT(lang);
  return (
    <>
      <title>{t('Page not found')}</title>
      <PageBanner lang={lang} title="Page not found" image="hero/parts" />
      <section className="section">
        <div className="wrap">
          <p className="lead">{t('The page you are looking for does not exist or has moved.')}</p>
          <Link className="btn btn--solid" href={localize(lang, '/')}>
            {t('Back to home')} <Icon name="arrow" />
          </Link>
        </div>
      </section>
    </>
  );
}
