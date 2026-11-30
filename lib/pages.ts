/** Shared helper for the page files. */
import type { Metadata } from 'next';
import { site } from './content';

/** Browser tab title, description and link preview text. */
export const pageMetadata = (title: string, description: string): Metadata => {
  // the home page passes no title, so its tab shows just the company name
  const fullTitle = title ? `${title} | ${site.name}` : site.name;
  return {
    title: fullTitle,
    description,
    openGraph: { type: 'website', siteName: site.name, title: fullTitle, description },
  };
};
