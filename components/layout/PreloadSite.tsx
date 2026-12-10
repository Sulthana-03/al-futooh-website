'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Downloads all the other pages and their pictures side by side with the first one, so that opening them later
 * needs no waiting. It starts at the first quiet moment, so the first page is not held up, and does nothing for
 * visitors who asked their browser to save data or are on a slow connection (3G or less).
 * Works on the built (live) site; "npm run dev" does not download pages in advance.
 */
export default function PreloadSite({ pages, pictures }: { pages: string[]; pictures: string[] }) {
  const router = useRouter();

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || /[23]g/.test(connection?.effectiveType ?? '')) return;

    const download = () => {
      pages.filter((page) => page !== window.location.pathname).forEach((page) => router.prefetch(page));
      pictures.forEach((source) => {
        const picture = new Image();
        picture.fetchPriority = 'low';
        picture.src = source;
      });
    };
    if ('requestIdleCallback' in window) {
      const idle = window.requestIdleCallback(download, { timeout: 1500 });
      return () => window.cancelIdleCallback(idle);
    }
    const timer = setTimeout(download, 1500);
    return () => clearTimeout(timer);
  }, [router, pages, pictures]);

  return null;
}
