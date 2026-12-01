import type { MetadataRoute } from 'next';
import { site } from '@/lib/content';

// written once, while building
export const dynamic = 'force-static';

/** Allows search engines in and points them to the page list: /robots.txt */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${site.url}/sitemap.xml` };
}
