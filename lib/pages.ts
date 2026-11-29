/** Shared helpers for the page files. */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { site } from './content';
import { getT, languages, type Lang } from './i18n';

export type PageProps = { params: Promise<{ lang: string }> };

export const asLang = (value: string): Lang => {
  if (!languages.includes(value as Lang)) notFound();
  return value as Lang;
};

/** Browser tab title, description and link preview text, in the page's language. */
export const pageMetadata = (lang: Lang, title: string, description: string): Metadata => {
  const t = getT(lang);
  // the home page passes no title, so its tab shows just the company name
  const fullTitle = title ? `${t(title)} | ${t(site.name)}` : t(site.name);
  return {
    title: fullTitle,
    description: t(description),
    openGraph: { type: 'website', siteName: t(site.name), title: fullTitle, description: t(description) },
  };
};
