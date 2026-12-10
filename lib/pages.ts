/** Shared helpers for search engines and link previews. */
import type { Metadata } from 'next';
import { site } from './content';

/** Picture shown when a link to the website is shared. */
const shareImage = { url: '/images/home/hero-1.webp', width: 1920, height: 1050, alt: site.name };

/**
 * Title, description, canonical address and link preview of one page.
 * `path` is the page's own address, such as "/about".
 */
export const pageMetadata = (title: string, description: string, path: string, image = shareImage): Metadata => {
  // the home page passes no title
  // search engines show about 60 characters, so a long article title is shown without the company name after it
  const withName = `${title} | ${site.name}`;
  const fullTitle = title ? (withName.length > 65 ? title : withName) : `${site.name} | Castrol Distributor in Kuwait`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'en', siteName: site.name, url: path, title: fullTitle, description, images: [image] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
  };
};

/** Facts about the company in the form search engines read (schema.org). */
export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/brand/logo.webp`,
  foundingDate: '2001',
  email: site.emails.general,
  telephone: site.phones[0].tel,
  address: { '@type': 'PostalAddress', streetAddress: 'Building 35, Street 46, Block 3, Al Shuwaikh', postOfficeBoxNumber: '449', addressLocality: 'Safat', postalCode: '13005', addressCountry: 'KW' },
};
