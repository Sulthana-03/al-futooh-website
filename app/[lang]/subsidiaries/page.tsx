import type { Metadata } from 'next';

import EnquiryCta from '@/components/ui/EnquiryCta';
import PageBanner from '@/components/ui/PageBanner';
import SplitRow from '@/components/ui/SplitRow';
import { subsidiaries } from '@/lib/content';
import { getT } from '@/lib/i18n';
import { asLang, pageMetadata, type PageProps } from '@/lib/pages';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata(asLang((await params).lang), 'Subsidiaries', 'Auto Quest, Health Quest, Khida and Technobat.');
}

export default async function SubsidiariesPage({ params }: PageProps) {
  const lang = asLang((await params).lang);
  const t = getT(lang);
  return (
    <>
      <PageBanner lang={lang} title="Subsidiaries" image="about/kuwait" />
      <section className="section">
        <div className="wrap rows">
          {subsidiaries.map((s) => (
            <SplitRow
              key={s.slug}
              id={s.slug}
              variant="portrait"
              image={{ src: `subsidiaries/${s.slug}`, width: 288, height: 519, alt: t(s.name) }}
              title={t(s.name)}
              paragraphs={[t(s.about)]}
              points={s.tags.map(t)}
            />
          ))}
        </div>
      </section>
      <EnquiryCta lang={lang} />
    </>
  );
}
