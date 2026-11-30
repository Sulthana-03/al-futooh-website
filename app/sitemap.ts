import type { MetadataRoute } from 'next';
import { brands, news, site } from '@/lib/content';

/** List of every page, for search engines: /sitemap.xml */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/about', '/products', '/subsidiaries', '/news', '/partners', '/contact', ...brands.map((b) => `/products/${b.slug}`), ...news.map((n) => `/news/${n.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}`, changeFrequency: path.startsWith('/news') ? 'weekly' : 'monthly', priority: path === '' ? 1 : 0.7 }));
}
