import type { Metadata } from 'next';

import EnquiryCta from '@/components/ui/EnquiryCta';
import PageBanner from '@/components/ui/PageBanner';
import SplitRow from '@/components/ui/SplitRow';
import { news } from '@/lib/content';
import { getT } from '@/lib/i18n';
import { asLang, pageMetadata, type PageProps } from '@/lib/pages';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return pageMetadata(asLang((await params).lang), 'News', 'Announcements and events from the group.');
}

export default async function NewsPage({ params }: PageProps) {
  const lang = asLang((await params).lang);
  const t = getT(lang);
  return (
    <>
      <PageBanner lang={lang} title="News" image="news/show" />
      <section className="section">
        <div className="wrap rows">
          {news.map((n) => (
            <SplitRow
              key={n.slug}
              id={n.slug}
              image={{ src: n.image, width: n.width, height: n.height, alt: '', position: n.position }}
              title={t(n.title)}
              paragraphs={[`${t(n.tag)} · ${t(n.date)}`, t(n.text)]}
            />
          ))}
        </div>
      </section>
      <EnquiryCta lang={lang} />
    </>
  );
}
