import type { MetadataRoute } from 'next';
import { brands, news, site } from '@/lib/content';
import { catalogue } from '@/lib/products';

// written once, while building
export const dynamic = 'force-static';

/** List of every page, for search engines: /sitemap.xml */
export default function sitemap(): MetadataRoute.Sitemap {
  const products = brands.flatMap((b) => catalogue[b.slug].flatMap((p) => [`/products/${b.slug}/${p.slug}`, ...(p.types ?? []).map((t) => `/products/${b.slug}/${p.slug}/${t.slug}`)]));
  const paths = ['', '/about', '/about/management', '/products', '/subsidiaries', '/news', '/careers', '/partners', '/contact', ...brands.map((b) => `/products/${b.slug}`), ...products, ...news.map((n) => `/news/${n.slug}`)];
  const lastModified = new Date(); // the day the site was built
  return paths.map((path) => ({ url: `${site.url}${path}`, lastModified, changeFrequency: path.startsWith('/news') ? 'weekly' : 'monthly', priority: path === '' ? 1 : 0.7 }));
}
