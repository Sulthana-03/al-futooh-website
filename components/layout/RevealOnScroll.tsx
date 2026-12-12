'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { createTraversalCheck } from '@/lib/traversal';

const TARGETS = '.card, .split > *, .logos li, .cta, .contact > *, .leader';

/** Lets sections rise gently into view as the visitor scrolls (see styles/motion.css). */
export default function RevealOnScroll() {
  const pathname = usePathname();
  const backOrForward = useRef(createTraversalCheck());

  useEffect(() => {
    // Back/Forward: the page was seen before, so show it as it was left, with nothing hidden to fade in
    if (backOrForward.current()) return;
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }) => {
            observer.unobserve(target);
            target.classList.add('is-in');
            // remove the helper classes afterwards so hover effects behave normally
            timers.push(window.setTimeout(() => target.classList.remove('reveal', 'is-in'), 700));
          });
      },
      { rootMargin: '0px' },
    );

    const elements = [...document.querySelectorAll<HTMLElement>(TARGETS)]
      // only what is still below the screen, so nothing visible ever blinks
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight);

    elements.forEach((el) => {
      const position = [...(el.parentElement?.children ?? [])].indexOf(el);
      el.style.setProperty('--delay', `${Math.min(position % 4, 3) * 0.05}s`);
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
