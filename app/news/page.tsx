import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import PageBanner from '@/components/ui/PageBanner';
import EnquiryCta from '@/components/ui/EnquiryCta';
import { news } from '@/lib/content';
import { pageMetadata } from '@/lib/pages';

import '@/styles/news.css';

export const metadata: Metadata = pageMetadata('News', 'News, announcements and events from Al Futooh International Group and its brands in Kuwait.', '/news');

export default function NewsPage() {
  return (
    <>
      <PageBanner title="News" image="news/show" parents={[{ label: 'Media', href: '/news' }]} />
      <section className="section" id="all-news">
        <ul className="wrap news-grid">
          {news.map((item, i) => (
            <li key={item.slug}>
              <Link href={`/news/${item.slug}`} className="news-card">
                <span className="news-card__picture">
                  <Image src={`/images/${item.image}.webp`} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 400px" loading={i < 3 ? 'eager' : 'lazy'} />
                </span>
                <span className="news-card__year">{item.date}</span>
                <h2>{item.title}</h2>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <EnquiryCta />
    </>
  );
}
