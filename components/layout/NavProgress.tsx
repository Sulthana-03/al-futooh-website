'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

/**
 * Makes sure a tapped link never looks ignored:
 * shows a thin bar while the next page is on its way, and scrolls again when the link points to where we already are.
 */
export default function NavProgress() {
  const pathname = usePathname();
  const [busy, setBusy] = useState(false);

  useEffect(() => setBusy(false), [pathname]);

  useEffect(() => {
    let timer = 0;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a');
      if (!link || link.target === '_blank' || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) {
        // same address as now (a section chosen a second time): the router will not scroll, so we do
        if (url.hash === window.location.hash) {
          window.setTimeout(() => {
            const section = url.hash && document.getElementById(url.hash.slice(1));
            if (section) section.scrollIntoView();
            else window.scrollTo({ top: 0 });
          }, 50);
        }
        return;
      }
      setBusy(true);
      clearTimeout(timer);
      timer = window.setTimeout(() => setBusy(false), 20000);
    };
    // coming back with the browser's Back button
    const reset = () => setBusy(false);
    document.addEventListener('click', onClick, true);
    window.addEventListener('pageshow', reset);
    window.addEventListener('popstate', reset);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pageshow', reset);
      window.removeEventListener('popstate', reset);
    };
  }, []);

  return busy ? <div className="nav-progress" role="progressbar" aria-label="Loading" /> : null;
}
