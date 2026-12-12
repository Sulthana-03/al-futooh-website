'use client';

import { usePathname } from 'next/navigation';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Makes sure a tapped link always answers the first time:
 * - a link to a section (or the top) of the page you are on is scrolled here, because the Next.js router
 *   only scrolled to the first section chosen and ignored the ones after it;
 * - a link to another page shows a thin bar while that page is on its way.
 */
export default function NavProgress() {
  const pathname = usePathname();
  const [busy, setBusy] = useState(false);

  useEffect(() => setBusy(false), [pathname]);

  // arriving on another page at a section (such as /about#mission): leaving the home page's smooth scrolling
  // loses the position, and the new, shorter page first sits where the old one was (at its footer).
  // So keep the page out of sight until the home page's smooth scrolling has been switched off, then jump
  // to the section without any scrolling animation, so nothing is seen on the way. The section comes from
  // the clicked link, because the address bar has not changed yet at that moment.
  const target = useRef('');
  const clicked = useRef(false); // the visit started with a tap on a link (not the Back button)
  const jump = (hash: string) => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'instant' });
  const opened = useRef(''); // the address this visit started on
  useLayoutEffect(() => {
    opened.current ||= pathname;
    // after a refresh the browser puts the page back where it was, so the section in the address is left alone
    const visit = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (!clicked.current && visit?.type === 'reload' && opened.current === pathname) return;
    const hash = target.current || window.location.hash;
    const byLink = clicked.current;
    target.current = '';
    clicked.current = false;
    // without a section, a page opened through a link must start at its top, not at the old scroll position
    if (pathname === '/' || (!hash && !byLink)) return;
    const root = document.documentElement;
    let frame = 0;
    let later = 0;
    const show = () => {
      if (hash) {
        jump(hash);
        // and once more a moment later, in case pictures have since moved the section
        later = window.setTimeout(() => jump(hash), 200);
      } else window.scrollTo({ top: 0, behavior: 'instant' });
      root.style.visibility = '';
    };
    if (root.classList.contains('is-smooth')) {
      root.style.visibility = 'hidden';
      const started = performance.now();
      const wait = () => {
        if (root.classList.contains('is-smooth') && performance.now() - started < 800) frame = requestAnimationFrame(wait);
        else show();
      };
      frame = requestAnimationFrame(wait);
    } else if (hash) {
      // the router puts the new page at its top just after it appears, so wait until then to move to the section,
      // keeping the page out of sight meanwhile: the top of the page is never seen
      root.style.visibility = 'hidden';
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(show);
      });
    } else show();
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(later);
      root.style.visibility = '';
    };
  }, [pathname]);

  useEffect(() => {
    let timer = 0;
    // "capture" runs before the Next.js link handler, which then leaves a prevented click alone
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a');
      if (!link || link.target === '_blank' || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        const section = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
        if (url.hash && !section) return;
        event.preventDefault();
        if (url.href !== window.location.href) window.history.pushState(null, '', url.href);
        // wait a moment so the menu has closed
        window.setTimeout(() => {
          const smoother = document.documentElement.classList.contains('is-smooth') ? ScrollSmoother.get() : undefined;
          if (smoother) smoother.scrollTo(section ?? 0, true, section ? 'top 110px' : undefined);
          else if (section) section.scrollIntoView({ behavior: 'smooth' });
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 30);
        return;
      }

      // a news article opens with its picture just under the menu bar, not at the empty space above it
      target.current = url.hash || (url.pathname.startsWith('/news/') ? '#article' : '');
      clicked.current = true;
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
