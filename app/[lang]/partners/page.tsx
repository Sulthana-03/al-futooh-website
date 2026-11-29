import type { Metadata } from 'next';

import EnquiryCta from '@/components/ui/EnquiryCta';
import PageBanner from '@/components/ui/PageBanner';
import PartnerLogos from '@/components/ui/PartnerLogos';
import { getT } from '@/lib/i18n';
import { asLang, pageMetadata, type PageProps } from '@/lib/pages';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata(asLang((await params).lang), 'Our Partners', 'The brands we work with.');
}

export default async function PartnersPage({ params }: PageProps) {
  const lang = asLang((await params).lang);
  const t = getT(lang);
  return (
    <>
      <PageBanner lang={lang} title="Our Partners" image="about/workshop" />
      <section className="section">
        <div className="wrap">
          <p className="lead">{t('Together with trusted partners, we build strong relationships and deliver lasting value.')}</p>
          <PartnerLogos lang={lang} />
        </div>
      </section>
      <EnquiryCta lang={lang} />
    </>
  );
}
