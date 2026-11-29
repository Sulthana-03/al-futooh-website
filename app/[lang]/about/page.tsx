import type { Metadata } from 'next';
import Link from 'next/link';

import EnquiryCta from '@/components/ui/EnquiryCta';
import Icon from '@/components/ui/Icon';
import PageBanner from '@/components/ui/PageBanner';
import SplitRow from '@/components/ui/SplitRow';
import { intro } from '@/lib/content';
import { getT, localize } from '@/lib/i18n';
import { asLang, pageMetadata, type PageProps } from '@/lib/pages';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata(asLang((await params).lang), 'About Us', intro.text);
}

export default async function AboutPage({ params }: PageProps) {
  const lang = asLang((await params).lang);
  const t = getT(lang);
  return (
    <>
      <PageBanner lang={lang} title="About Us" image="about/kuwait" />
      <section className="section">
        <div className="wrap rows">
          <SplitRow
            image={{ src: 'about/workshop', width: 1100, height: 734, alt: t('Technician servicing a car') }}
            title={t(intro.title)}
            paragraphs={[t(intro.text)]}
            points={intro.points.map(t)}
          />
          <SplitRow
            variant="portrait"
            image={{ src: 'subsidiaries/auto-quest', width: 288, height: 519, alt: t('Auto Quest service station') }}
            title={t('From one distributorship to a family of businesses')}
            paragraphs={[t('The group started with Castrol lubricants and has since diversified into car care through Auto Quest, healthy food through Health Quest, priority fuelling through Khida and construction through Technobat.')]}
          >
            <Link className="btn btn--solid" href={localize(lang, '/subsidiaries')}>
              {t('See our subsidiaries')} <Icon name="arrow" />
            </Link>
          </SplitRow>
        </div>
      </section>
      <EnquiryCta lang={lang} />
    </>
  );
}
