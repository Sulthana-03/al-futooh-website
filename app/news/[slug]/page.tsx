import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import CenterBanner from '@/components/ui/CenterBanner';
import EnquiryCta from '@/components/ui/EnquiryCta';
import Icon from '@/components/ui/Icon';
import { news } from '@/lib/content';
import { pageMetadata } from '@/lib/pages';

import '@/styles/news.css';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

const findNews = (slug: string) => news.find((item) => item.slug === slug) ?? notFound();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findNews((await params).slug);
  return pageMetadata(item.title, item.text[0], `/news/${item.slug}`);
}

export default async function NewsArticlePage({ params }: Props) {
  const item = findNews((await params).slug);
  // tall pictures are shown whole, wide ones at full width
  const tall = item.height > item.width;

  return (
    <>
      <CenterBanner title="News and Events" image="news/show" target="article" heading={false} />
      <article className="section" id="article">
        <div className="wrap article">
          <figure className={`article__picture${tall ? ' is-tall' : ''}`}>
            <Image src={`/images/${item.image}.webp`} width={item.width} height={item.height} alt={item.title} sizes="(max-width: 1100px) 100vw, 1100px" loading="eager" />
          </figure>
          <div className="article__body">
            <svg className="article__quote" viewBox="0 0 106 70" aria-hidden="true">
              <path d="M4 4h42v34H36l5 28L4 38zM60 4h42v34H92l5 28-37-28z" fill="none" stroke="currentColor" strokeWidth="7" />
            </svg>
            <div>
              <p className="article__meta">
                {item.tag} · {item.date}
              </p>
              <h1>{item.title}</h1>
              {item.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <Link className="btn btn--ghost" href="/news">
                <Icon name="left" /> All news
              </Link>
            </div>
          </div>
        </div>
      </article>
      <EnquiryCta />
    </>
  );
}
