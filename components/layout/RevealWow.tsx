'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { createTraversalCheck } from '@/lib/traversal';

/** What WOW.js does in the approved design: ".wow" elements fade up when they are scrolled into view. */
export default function RevealWow() {
  const pathname = usePathname();
  const backOrForward = useRef(createTraversalCheck());

  useEffect(() => {
    // Back/Forward: the page was seen before, so show it as it was left, with nothing hidden to fade in
    if (backOrForward.current()) return;
    const elements = [...document.querySelectorAll<HTMLElement>('.ref .wow')];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        const el = target as HTMLElement;
        el.style.visibility = '';
        el.style.animationName = '';
        // half the design's waiting time, so the content is there when the visitor is
        el.style.animationDelay = el.dataset.wowDelay ? `${parseFloat(el.dataset.wowDelay) / 2}s` : '';
        el.classList.add('animated');
      });
    });
    elements.forEach((el) => {
      el.style.visibility = 'hidden';
      el.style.animationName = 'none';
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      elements.forEach((el) => {
        el.classList.remove('animated');
        el.style.visibility = el.style.animationName = el.style.animationDelay = '';
      });
    };
  }, [pathname]);

  return null;
}
