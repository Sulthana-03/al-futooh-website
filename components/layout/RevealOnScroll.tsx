'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const TARGETS = '.head, .card, .features li, .split > *, .logos li, .cta, .contact > *, .parts__copy, .quick__grid';

/** Lets sections rise gently into view as the visitor scrolls (see styles/motion.css). */
export default function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }) => {
            observer.unobserve(target);
            target.classList.add('is-in');
            // remove the helper classes afterwards so hover effects behave normally
            timers.push(window.setTimeout(() => target.classList.remove('reveal', 'is-in'), 1100));
          });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    const elements = [...document.querySelectorAll<HTMLElement>(TARGETS)]
      // only what is still below the screen, so nothing visible ever blinks
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight);

    elements.forEach((el) => {
      const position = [...(el.parentElement?.children ?? [])].indexOf(el);
      el.style.setProperty('--delay', `${Math.min(position % 4, 3) * 0.08}s`);
      el.classList.add('reveal');
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      elements.forEach((el) => el.classList.remove('reveal', 'is-in'));
    };
  }, [pathname]);

  return null;
}
