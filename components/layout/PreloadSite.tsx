'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Once the first page has finished loading, downloads all the other pages and their pictures side by side,
 * so that opening them later needs no waiting. It starts after "load" so the first page is not slowed down,
 * and does nothing for visitors who asked their browser to save data or are on a very slow connection.
 * Works on the built (live) site; "npm run dev" does not download pages in advance.
 */
export default function PreloadSite({ pages, pictures }: { pages: string[]; pictures: string[] }) {
  const router = useRouter();

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || connection?.effectiveType?.includes('2g')) return;

    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => {
        pages.filter((page) => page !== window.location.pathname).forEach((page) => router.prefetch(page));
        pictures.forEach((source) => {
          const picture = new Image();
          picture.fetchPriority = 'low';
          picture.src = source;
        });
      }, 300);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });

    return () => {
      window.removeEventListener('load', start);
      window.clearTimeout(timer);
    };
  }, [router, pages, pictures]);

  return null;
}
