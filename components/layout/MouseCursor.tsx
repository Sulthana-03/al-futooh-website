'use client';

import { useEffect, useRef } from 'react';

/** The ring and dot of the approved design that follow the mouse. Not used on touch screens. */
export default function MouseCursor() {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const parts = [outer.current!, inner.current!];
    const move = (e: PointerEvent) => {
      const overLink = !!(e.target as Element).closest?.('a, button, .cursor-pointer');
      parts.forEach((el) => {
        el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        el.style.visibility = 'visible';
        el.classList.toggle('cursor-hover', overLink);
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <>
      <div ref={outer} className="mouseCursor cursor-outer" aria-hidden="true" />
      <div ref={inner} className="mouseCursor cursor-inner" aria-hidden="true" />
    </>
  );
}
